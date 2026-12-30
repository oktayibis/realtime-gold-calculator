import React, { useState } from "react";

import TotalContext from "./total.context";
import { sumTotal } from "../utils/quantity";

const API_URL = "https://api.collectapi.com/economy/goldPrice";
const API_KEY = "apikey 6ir98Q5slIwaWaRHHoqNFr:4rUydREoQA4XeR0cEw3Wsh";

const TotalProvider = ({ children }) => {
  const [totalPrice, setTotalPrice] = useState(0);
  const [totalList, setTotalList] = useState([]);

  const [goldPriceList, setGoldPriceList] = useState({
    list: [],
    isLoaded: false,
  });
  const getRealData = async () => {
    fetch(API_URL, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: API_KEY,
      },
    })
      .then((response) => response.json())
      .then((data) =>
        setGoldPriceList({ list: data.result.slice(0, 6), isLoaded: true })
      )
      .catch((error) => console.log(error.message));
  };

  const getTotalPrice = () => sumTotal(totalList).toFixed(2);

  const addNumber = (number, index) => {
    const value = Number.isFinite(number) ? number : 0;
    setTotalList((previousList) => {
      const newList = [...previousList];
      newList[index] = value;
      return newList;
    });
  };

  return (
    <TotalContext.Provider
      value={{
        totalHelper: [totalPrice, setTotalPrice],
        getRealData: getRealData,
        goldPriceList: goldPriceList,
        getTotalPrice: getTotalPrice,
        addNumber: addNumber,
      }}
    >
      {children}
    </TotalContext.Provider>
  );
};

export default TotalProvider;
