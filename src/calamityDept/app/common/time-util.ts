export class TimeUtil {

  private static addZero(n:number) {

    return n < 10 ? '0' + n.toString() : n;
  }

  // 현재 시간을 리턴
  public static getCurrentDate() {
    let date = new Date();

    return date.getFullYear().toString() +
      this.addZero(date.getMonth() + 1) +
      this.addZero(date.getDate()) +
      this.addZero(date.getHours()) +
      this.addZero(date.getMinutes()) +
      this.addZero(date.getSeconds());
  }


}
