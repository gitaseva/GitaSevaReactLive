import React from "react";
import { useTranslation } from "react-i18next";
import DefaultBook from "../Images/defaultBook.png";

interface EBooksProps {
  totalrecords: number;
  SortValue: string;
  setSortValue: (e: any) => void;
  books: any[];
  image: any;
  title: string;
  navigateValue: (value: any) => void;
}

export const EBooks: React.FC<EBooksProps> = ({
  totalrecords,
  SortValue,
  setSortValue,
  books,
  image,
  title,
  navigateValue,
}) => {
  const { t } = useTranslation();
  return (
    <div
      className="detailbg"
      style={{
        display: "block",
        padding: "16px",
        borderRadius: "4px",
        background: "#FFFAF0",
        boxShadow: "0 0 7px 1px #f5deb1",
        height: "100%",
        fontFamily: "ChanakyaUni",
      }}
    >
      <div className="sidebarmargin">
        <div
          className="align-items-center row"
          style={{ margin: "-10px -10px 25px -10px" }}
        >
          <div className="col-6">
            <div className="filter1" style={{ marginTop: "10px" }}>
              <label>
                {t("Total_Records_tr")} : {totalrecords}
              </label>
            </div>
          </div>
          <div className="col-6">
            <div className="filter1" style={{ textAlign: "right" }}>
              <label>{t("Sort_tr")} </label>
              <select
                style={{ backgroundColor: "#FFF2D5", cursor: "pointer" }}
                value={SortValue}
                onChange={(e) => {
                  setSortValue(e.target.value);
                }}
              >
                <option style={{cursor: "pointer"}} value="3">{t("Popular_tr")}</option>
                <option value="2">{t("Latest_tr")}</option>
                <option value="0">{t("General_tr")}</option>
                <option value="1">{t("Title_tr")}</option>
              </select>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div>
          <div className="row">
            {books.map((bookdata) => (
              <div className="col-lg-3 col-sm-6 col-md-6">
                <div
                  className="Authorlist"
                  key={bookdata}
                  onClick={() => {
                    // navigateValue(bookdata)
                  }}
                >
                  <div className="bookBox">
                    <a>
                      <img
                        style={{
                          cursor: "pointer",
                          borderRadius: 0,
                        }}
                        src={""}
                        onError={(e) => {
                          e.currentTarget.src = DefaultBook;
                        }}
                        alt={bookdata}
                        title={bookdata}
                        width="117"
                        height="165"
                      />
                      <p style={{ cursor: "pointer" }}>
                        {bookdata}
                      </p>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}; 