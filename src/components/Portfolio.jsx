/* eslint-disable no-unused-vars */
import React, { useState } from "react";
// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   Legend,
//   ResponsiveContainer,
//   ReferenceLine,
// } from "recharts";

// Sample NAV data structure
// const navData = [
//   { date: "2019-01-01", nav: 100 },
//   { date: "2019-02-01", nav: 102 },
//   { date: "2019-03-01", nav: 105 },
//   { date: "2019-04-01", nav: 103 },
//   { date: "2019-05-01", nav: 108 },
//   { date: "2019-06-01", nav: 110 },
//   { date: "2019-07-01", nav: 112 },
//   { date: "2019-08-01", nav: 108 },
//   { date: "2019-09-01", nav: 115 },
//   { date: "2019-10-01", nav: 118 },
//   { date: "2019-11-01", nav: 120 },
//   { date: "2019-12-01", nav: 125 },
//   { date: "2020-01-01", nav: 128 },
//   { date: "2020-02-01", nav: 130 },
//   { date: "2020-03-01", nav: 95 },
//   { date: "2020-04-01", nav: 105 },
//   { date: "2020-05-01", nav: 115 },
//   { date: "2020-06-01", nav: 120 },
//   { date: "2020-07-01", nav: 125 },
//   { date: "2020-08-01", nav: 130 },
//   { date: "2020-09-01", nav: 128 },
//   { date: "2020-10-01", nav: 132 },
//   { date: "2020-11-01", nav: 140 },
//   { date: "2020-12-01", nav: 145 },
//   { date: "2021-01-01", nav: 148 },
//   { date: "2021-02-01", nav: 152 },
//   { date: "2021-03-01", nav: 155 },
//   { date: "2021-04-01", nav: 158 },
//   { date: "2021-05-01", nav: 160 },
//   { date: "2021-06-01", nav: 165 },
//   { date: "2021-07-01", nav: 168 },
//   { date: "2021-08-01", nav: 172 },
//   { date: "2021-09-01", nav: 175 },
//   { date: "2021-10-01", nav: 180 },
//   { date: "2021-11-01", nav: 182 },
//   { date: "2021-12-01", nav: 185 },
//   { date: "2022-01-01", nav: 188 },
//   { date: "2022-02-01", nav: 185 },
//   { date: "2022-03-01", nav: 182 },
//   { date: "2022-04-01", nav: 178 },
//   { date: "2022-05-01", nav: 175 },
//   { date: "2022-06-01", nav: 170 },
//   { date: "2022-07-01", nav: 175 },
//   { date: "2022-08-01", nav: 178 },
//   { date: "2022-09-01", nav: 175 },
//   { date: "2022-10-01", nav: 180 },
//   { date: "2022-11-01", nav: 185 },
//   { date: "2022-12-01", nav: 188 },
//   { date: "2023-01-01", nav: 192 },
//   { date: "2023-02-01", nav: 195 },
//   { date: "2023-03-01", nav: 198 },
//   { date: "2023-04-01", nav: 202 },
//   { date: "2023-05-01", nav: 208 },
//   { date: "2023-06-01", nav: 215 },
//   { date: "2023-07-01", nav: 220 },
//   { date: "2023-08-01", nav: 218 },
//   { date: "2023-09-01", nav: 222 },
//   { date: "2023-10-01", nav: 225 },
//   { date: "2023-11-01", nav: 235 },
//   { date: "2023-12-01", nav: 245 },
//   { date: "2024-01-01", nav: 252 },
//   { date: "2024-02-01", nav: 258 },
//   { date: "2024-03-01", nav: 265 },
//   { date: "2024-04-01", nav: 280 },
// ];

const App = () => {
  const [startDate, setStartDate] = useState("2019-01-01");
  const [endDate, setEndDate] = useState("2024-04-24");

  // Calculate returns and drawdown
  // const chartData = useMemo(() => {
  //   const initialNav = navData[0].nav;
  //   return navData.map((item, index) => {
  //     const equityValue = (item.nav / initialNav) * 100;

  //     // Calculate peak up to current point
  //     let currentPeak = initialNav;
  //     for (let i = 0; i <= index; i++) {
  //       currentPeak = Math.max(currentPeak, navData[i].nav);
  //     }

  //     const drawdown = ((item.nav - currentPeak) / currentPeak) * 100;

  //     return {
  //       date: item.date,
  //       equity: equityValue,
  //       benchmark: (100 + index * 0.5) * (1 + Math.sin(index * 0.2) * 0.1),
  //       drawdown: drawdown,
  //     };
  //   });
  // }, []);

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f8f9fa",
        minHeight: "100vh",
        marginLeft: "240px",
        flex: 1,
        padding: "40px 60px",
        width: "80vw",
        // border: "1px solid black",
        display: "flex",
      }}
    >
      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          backgroundColor: "white",
          borderRadius: "8px",
          padding: "30px",
          boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "30px",
          }}
        >
          <h2
            style={{
              margin: 0,
              fontSize: "24px",
              color: "#333",
            }}
          >
            Trailing Returns
          </h2>
          <button
            style={{
              backgroundColor: "#00d09c",
              color: "white",
              border: "none",
              borderRadius: "4px",
              padding: "8px 16px",
              cursor: "pointer",
              fontSize: "14px",
            }}
          >
            ↓
          </button>
        </div>

        {/* Returns Table */}
        <div style={{ overflowX: "auto", marginBottom: "40px" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              fontSize: "14px",
            }}
          >
            <thead>
              <tr style={{ borderBottom: "2px solid #e0e0e0" }}>
                <th
                  style={{
                    padding: "12px",
                    textAlign: "left",
                    color: "#666",
                    fontWeight: "500",
                  }}
                >
                  NAME
                </th>
                <th
                  style={{
                    padding: "12px",
                    textAlign: "right",
                    color: "#666",
                    fontWeight: "500",
                  }}
                >
                  YTD
                </th>
                <th
                  style={{
                    padding: "12px",
                    textAlign: "right",
                    color: "#666",
                    fontWeight: "500",
                  }}
                >
                  1D
                </th>
                <th
                  style={{
                    padding: "12px",
                    textAlign: "right",
                    color: "#666",
                    fontWeight: "500",
                  }}
                >
                  1W
                </th>
                <th
                  style={{
                    padding: "12px",
                    textAlign: "right",
                    color: "#666",
                    fontWeight: "500",
                  }}
                >
                  1M
                </th>
                <th
                  style={{
                    padding: "12px",
                    textAlign: "right",
                    color: "#666",
                    fontWeight: "500",
                  }}
                >
                  3M
                </th>
                <th
                  style={{
                    padding: "12px",
                    textAlign: "right",
                    color: "#666",
                    fontWeight: "500",
                  }}
                >
                  6M
                </th>
                <th
                  style={{
                    padding: "12px",
                    textAlign: "right",
                    color: "#666",
                    fontWeight: "500",
                  }}
                >
                  1Y
                </th>
                <th
                  style={{
                    padding: "12px",
                    textAlign: "right",
                    color: "#666",
                    fontWeight: "500",
                  }}
                >
                  3Y
                </th>
                <th
                  style={{
                    padding: "12px",
                    textAlign: "right",
                    color: "#666",
                    fontWeight: "500",
                  }}
                >
                  SI
                </th>
                <th
                  style={{
                    padding: "12px",
                    textAlign: "right",
                    color: "#666",
                    fontWeight: "500",
                  }}
                >
                  DD
                </th>
                <th
                  style={{
                    padding: "12px",
                    textAlign: "right",
                    color: "#666",
                    fontWeight: "500",
                  }}
                >
                  MAXDD
                </th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: "1px solid #f0f0f0" }}>
                <td style={{ padding: "12px", fontWeight: "500" }}>Focussed</td>
                <td
                  style={{
                    padding: "12px",
                    textAlign: "right",
                    color: "#dc3545",
                  }}
                >
                  -1.7%
                </td>
                <td
                  style={{
                    padding: "12px",
                    textAlign: "right",
                    color: "#28a745",
                  }}
                >
                  0.1%
                </td>
                <td
                  style={{
                    padding: "12px",
                    textAlign: "right",
                    color: "#28a745",
                  }}
                >
                  2.9%
                </td>
                <td
                  style={{
                    padding: "12px",
                    textAlign: "right",
                    color: "#28a745",
                  }}
                >
                  7.6%
                </td>
                <td
                  style={{
                    padding: "12px",
                    textAlign: "right",
                    color: "#28a745",
                  }}
                >
                  2.2%
                </td>
                <td
                  style={{
                    padding: "12px",
                    textAlign: "right",
                    color: "#28a745",
                  }}
                >
                  10.1%
                </td>
                <td
                  style={{
                    padding: "12px",
                    textAlign: "right",
                    color: "#28a745",
                  }}
                >
                  43.5%
                </td>
                <td
                  style={{
                    padding: "12px",
                    textAlign: "right",
                    color: "#28a745",
                  }}
                >
                  23.9%
                </td>
                <td
                  style={{
                    padding: "12px",
                    textAlign: "right",
                    color: "#28a745",
                  }}
                >
                  22.5%
                </td>
                <td
                  style={{
                    padding: "12px",
                    textAlign: "right",
                    color: "#dc3545",
                  }}
                >
                  -2.8%
                </td>
                <td
                  style={{
                    padding: "12px",
                    textAlign: "right",
                    color: "#dc3545",
                  }}
                >
                  -40.3%
                </td>
              </tr>
              <tr>
                <td style={{ padding: "12px", fontWeight: "500" }}>NIFTY50</td>
                <td
                  style={{
                    padding: "12px",
                    textAlign: "right",
                    color: "#28a745",
                  }}
                >
                  3.1%
                </td>
                <td
                  style={{
                    padding: "12px",
                    textAlign: "right",
                    color: "#28a745",
                  }}
                >
                  0.1%
                </td>
                <td
                  style={{
                    padding: "12px",
                    textAlign: "right",
                    color: "#28a745",
                  }}
                >
                  1.1%
                </td>
                <td
                  style={{
                    padding: "12px",
                    textAlign: "right",
                    color: "#28a745",
                  }}
                >
                  1.4%
                </td>
                <td
                  style={{
                    padding: "12px",
                    textAlign: "right",
                    color: "#28a745",
                  }}
                >
                  4.4%
                </td>
                <td
                  style={{
                    padding: "12px",
                    textAlign: "right",
                    color: "#28a745",
                  }}
                >
                  16.2%
                </td>
                <td
                  style={{
                    padding: "12px",
                    textAlign: "right",
                    color: "#28a745",
                  }}
                >
                  26.2%
                </td>
                <td
                  style={{
                    padding: "12px",
                    textAlign: "right",
                    color: "#28a745",
                  }}
                >
                  16.0%
                </td>
                <td
                  style={{
                    padding: "12px",
                    textAlign: "right",
                    color: "#28a745",
                  }}
                >
                  14.5%
                </td>
                <td
                  style={{
                    padding: "12px",
                    textAlign: "right",
                    color: "#dc3545",
                  }}
                >
                  -1.5%
                </td>
                <td
                  style={{
                    padding: "12px",
                    textAlign: "right",
                    color: "#dc3545",
                  }}
                >
                  -38.4%
                </td>
              </tr>
            </tbody>
          </table>
          <p
            style={{
              fontSize: "12px",
              color: "#999",
              marginTop: "10px",
              fontStyle: "italic",
            }}
          >
            Note: Returns above 1 year are annualised.
          </p>
        </div>
      </div>
    </div>
  );
};

export default App;
