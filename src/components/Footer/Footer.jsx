import footerCSS from "./footer.module.css";

export default function Footer() {
  return (
    <footer>
      <div
        className={
          footerCSS.top +
          " d-flex justify-content-center align-items-center text-white text-center py-5"
        }
      >
        <div className="container d-flex justify-content-around flex-wrap w-100">
          <div className={ footerCSS.topWidth + " card bg-transparent border-0 text-white p-3"}>
            <div className="card-body">
              <h5 className="card-title pt-4 h3 mb-3">LOCATION</h5>
              <h6 className="card-subtitle mb-3">2215 John Daniel Drive</h6>
              <p className="card-text mb-3">Clark, MO 65243</p>
            </div>
          </div>
          <div className={ footerCSS.topWidth + " card bg-transparent border-0 text-white p-3"}>
            <div className="card-body">
              <h5 className="card-title h2 mb-2 pt-4 h3">AROUND THE WEB</h5>
              <div className="card-subtitle mb-2 mt-3">
                <span className="mx-2 border border-white rounded-circle p-2">
                  <i className="fa-brands fa-facebook"></i>
                </span>
                <span className="mx-2 border border-white rounded-circle p-2">
                  <i className="fa-brands fa-twitter"></i>
                </span>
                <span className="mx-2 border border-white rounded-circle p-2">
                  <i className="fa-brands fa-linkedin-in"></i>
                </span>
                <span className="mx-2 border border-white rounded-circle p-2">
                  <i className="fa-solid fa-globe"></i>
                </span>
              </div>
            </div>
          </div>
          <div className={ footerCSS.topWidth + " card bg-transparent border-0 text-white p-3"}>
            <div className="card-body">
              <h5 className="card-title pt-4 mb-2 h3">ABOUT FREELANCER</h5>

              <p className="card-text">Freelance is a free to use, licensed Bootstrap theme created by Route</p>
            </div>
          </div>
        </div>
      </div>

      <div
        className={
          footerCSS.bottom +
          " d-flex justify-content-center align-items-center text-white text-center py-3"
        }
      >
        <p className="mb-3 pt-2">Copyright © Your Website 2021</p>
      </div>
    </footer>
  );
}
