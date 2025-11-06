import { makeAutoObservable } from "mobx";

class AppStore {
  username: string = "Guest";
  selectedDate: Date = new Date(); // ✅ default hari ini

  constructor() {
    makeAutoObservable(this);
  }

  setUsername(name: string) {
    this.username = name;
  }

  setDate(date: Date) {
    this.selectedDate = date;
  }
}

export const appStore = new AppStore();
