// import React from "react";
// import { useNavigate } from "react-router-dom";
// import heroFood from "../../assets/backroundfood2.jpg";

// const HeroSection = () => {
//   const navigate = useNavigate();

//   return (
//     <section
//       style={{
//         position: "relative",
//         height: "80vh",
//         display: "flex",
//         flexDirection: "column",
//         alignItems: "center",
//         justifyContent: "center",
//         textAlign: "center",
//         background: `linear-gradient(135deg, rgba(255, 107, 53, 0.42), rgba(255, 71, 86, 0.58)), url(${heroFood}) center/cover no-repeat`,
//         color: "white",
//         padding: "20px",
//       }}
//     >
//       {/* Headline */}
//       <h1
//         style={{
//           fontSize: "3.5rem",
//           fontWeight: "800",
//           marginBottom: "20px",
//           textShadow: "2px 2px 8px rgba(0,0,0,0.4)",
//         }}
//       >
//         Taste the Best of Africa 🍲
//       </h1>

//       {/* Subtext */}
//       <p
//         style={{
//           fontSize: "1.3rem",
//           maxWidth: "600px",
//           marginBottom: "30px",
//           lineHeight: "1.6",
//         }}
//       >
//         Freshly prepared African dishes delivered hot & fast. Experience the
//         rich flavors from jollof rice to grilled suya, right at your doorstep.
//       </p>

//       {/* CTA Button */}
//       <button
//         onClick={() => navigate("/menu")}
//         style={{
//           background: "linear-gradient(135deg, #ff6b35, #ff4757)",
//           border: "none",
//           padding: "16px 36px",
//           fontSize: "1.2rem",
//           fontWeight: "600",
//           color: "white",
//           borderRadius: "50px",
//           cursor: "pointer",
//           transition: "all 0.3s ease",
//           boxShadow: "0 10px 25px rgba(255,107,53,0.4)",
//         }}
//         onMouseEnter={(e) =>
//           (e.currentTarget.style.transform = "scale(1.05)")
//         }
//         onMouseLeave={(e) =>
//           (e.currentTarget.style.transform = "scale(1)")
//         }
//       >
//         Order Now 🍴
//       </button>
//     </section>
//   );
// };

// export default HeroSection;
