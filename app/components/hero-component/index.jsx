import React from "react";

function HeroComponent() {
  return (
    <>
      <section aria-label="Hero Section">
        <div
          className="hero min-h-[100dvh]"
          style={{ 
            backgroundImage: "url(/img/bannerhero6.jpg)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat"
          }}
        >
          <div
            className="hero-overlay"
            style={{ backgroundColor: "rgba(0,0,0,0.35)" }}
          ></div>

          {/* El título va arriba en mobile y a la izquierda en desktop, para no tapar a la persona de la foto */}
          <div
            className="hero-content w-10/12 p-0 text-white"
            style={{
              alignSelf: "start",
              maxWidth: "none",
              paddingTop: "max(8rem, min(38dvh, 22vw))",
            }}
          >
            <h1
              className="w-full text-center lg:text-left font-bold drop-shadow-md"
              style={{
                fontSize: "clamp(2rem, 9vw, max(3.25rem, min(5.2vw, 8rem)))",
                lineHeight: 1.1,
              }}
            >
              Cooperativa <span className="lg:flex">PTGA</span>
            </h1>
          </div>
        </div>
      </section>
    </>
  );
}

export default HeroComponent;

// from-blue-400 to-cyan-900
