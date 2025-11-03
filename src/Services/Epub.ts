import { ApiUtility } from "./ApiUtility";

class EpubService {
  route = "/posts";
  aboutRoute = "/api/settings/aboutus?lang=";
  lastpositionRoute = "/api/user/";
  savevivekvanibookmarks = "/api/user/vivekvanimarks?vivekvaniId=";
  getvivekvanibookmarks = "/api/user/vivekvanimarks?bookId=";
  removevanimark = "/api/user/vivekvanimarks?vivekvaniId=";
  removebkmark = "/api/user/bookmarks?bookId=";
  getbkmark = "/api/user/bookmarks?BookId=";
  refreshtoken = "/api/user/RefreshTokenV2"

  getAboutData = (lang: string) => {
    return ApiUtility.get(this.aboutRoute + lang);
  };

  SaveLastPositionAndClose = (
    lstposition: string,
    bookId: string,
    last_cfi: string,
    bookfontsize: string
  ) => {
    return ApiUtility.post(
      this.lastpositionRoute +
      lstposition +
      "?bookId=" +
      bookId +
      "&cfi=" +
      last_cfi +
      "&bookfontsize=" +
      bookfontsize,
      {
        Headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      }
    );
  };

  savebookmark = (
    bookmarkposition: string,
    bookId: string,
    cfi: string,
    chaptername: string
  ) => {
    return ApiUtility.post(
      this.lastpositionRoute +
      bookmarkposition +
      "?bookId=" +
      bookId +
      "&cfi=" +
      cfi +
      "&chaptername=" +
      chaptername,
      {
        Headers: {
          authorization: localStorage.getItem("UserId"),
          Accept: "application/json",
        },
      }
    );
  };

  savevivekvanimark = (
    bookId: string,
    cfi: string,
    chaptername: string
  ) => {
    return ApiUtility.post(
      this.savevivekvanibookmarks +
      bookId +
      "&cfi=" +
      cfi +
      "&chaptername=" +
      chaptername,
      {
        Headers: {
          authorization: localStorage.getItem("UserId"),
          Accept: "application/json",
        },
      }
    );
  };

  getvivekvanimark = (bookId: string) => {
    return ApiUtility.get(this.getvivekvanibookmarks + bookId);
  };

  deletevivekmark(bookmarkposition: string, bookId: string, cfi: string) {
    return ApiUtility.delete(this.removevanimark + bookId + "&cfi=" + cfi);
  }

  removebookmark(bookmarkposition: string, bookId: string, cfi: string) {
    return ApiUtility.delete(this.lastpositionRoute + bookmarkposition + "?bookId=" + bookId + "&cfi=" + cfi);
  }

  getbookmark = (bookmarkposition: string, bookId: string) => {
    return ApiUtility.get(this.lastpositionRoute + bookmarkposition + "?bookId=" + bookId);
  };

  getLastPosition(lstposition: string, bookId: string) {
    return ApiUtility.get(this.lastpositionRoute + lstposition + "?bookId=" + bookId,
      {
        Headers: {
          authorization: localStorage.getItem("Token"),
          Accept: "application/json",
        },
      }
    );
  }

  refreshexpiredtoken = (
    userId: string,
    medium: 1,
    fcmToken: string
  ) => {
    return ApiUtility.post(
      this.refreshtoken,
      {
        userId: userId,
        medium: 1,
        fcmToken: fcmToken
      },
    );
  };
}

export default new EpubService();