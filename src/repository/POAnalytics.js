class POAnalytics {
  constructor(client, cookieId, consumer_name) {
    this.client = client;
    this.consumer_name = consumer_name;
    this.cookieId = cookieId;
    this.group = "POA:" + cookieId;
    this.cpm = "CPM:" + cookieId;
    // consumer logic
    this.totalclicks = 0;
    this.totalMinute = 0;
  }
  async createGroup(){
    //creating group
    try{
      await this.client.xGroupCreate(this.cpm,this.group,"0");
    }catch(err){
      console.error("Group Already Created ",err);
    }
  }
  async getPending() {
    const data = await this.client.xReadGroup(
      this.group,
      this.consumer_name,
      {
        key: this.cpm,
        id: "0",
      },
      {
        Count: 5,
      },
    );
    if (data[0].messages.length == 0) return false;
    else return data;
  }
  async getUnConsumed() {
    const data = await this.client.xReadGroup(
      this.group,
      this.consumer_name,
      {
        key: this.cpm,
        id: ">",
      },
      {
        Count: 5,
      },
    );
    return data;
  }
  update(body){
    this.totalclicks += Number(body.clicks);
    this.totalMinute += Number(body.minute) + 1 - this.totalMinute;
    console.log(this.totalclicks,this.totalMinute);
  }
  async consume() {
    let data = await this.getPending();
    if (!data) {
      data = await this.getUnConsumed();
      if(data==null) return false;
    }
    for(const element of data[0].messages){
      this.update(element.message);
      await this.client.xAck(this.cpm,this.group,element.id);
    }
    //set redis analytics
    const cpm = this.totalclicks/this.totalMinute;
    console.log("CPM was : ", cpm);
    await this.client.set("Analytics:"+this.cookieId,cpm);
    return true;
  }
}

export {POAnalytics}
