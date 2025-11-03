import { ApiUtility } from "./ApiUtility";

class QuoteService {
  
  route = "/posts";
  divinequotesRoute = "/api/Quotes";
  categoryRoute = "/api/settings/filters?lang=";


  getFilters = (lang: string, productFor: string) => {
    return ApiUtility.get(
      this.categoryRoute + lang + "&productFor=" + productFor
    );
  };

  getDivineQuotesId(id: string) {
    return ApiUtility.get(
      this.divinequotesRoute + id + "?lang=" + localStorage.getItem("lan")
    );
  }

  getDivineQuotes = (start: number, length: number) => {
    return ApiUtility.get(
      this.divinequotesRoute +
      "?start=" +
      start +
      "&length=" +
      length
    );
  };
}
export default new QuoteService();