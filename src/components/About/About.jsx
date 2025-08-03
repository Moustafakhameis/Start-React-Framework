import aboutCSS from "./About.module.css";

export default function About() {
  return (
    <>
      <div
        className={
          "d-flex justify-content-center align-items-center text-center vh-100" +
          " " +
          aboutCSS.about
        }
      >
        <div className="text-center pt-4 text-light">
          <h1 className="text-uppercase mb-2 fw-bold">about component</h1>
          <div className="d-flex justify-content-center align-items-center mb-2">
            <div className={aboutCSS.lineLeft + " me-3"}></div>
            <i class="fa-solid fa-star"></i>
            <div className={aboutCSS.lineRight + " ms-3"}></div>
          </div>
        </div>
        <div className="container text-start text-light d-flex justify-content-center align-items-center">
          <p className={aboutCSS.pL}>
            Freelancer is a free bootstrap theme created by Route. The download
            includes the complete source files including HTML, CSS, and
            JavaScript as well as optional SASS stylesheets for easy
            customization.
          </p>
          <p className={aboutCSS.pR}> 
            Freelancer is a free bootstrap theme created by Route. The download
            includes the complete source files including HTML, CSS, and
            JavaScript as well as optional SASS stylesheets for easy
            customization.
          </p>
        </div>
      </div>
    </>
  );
}
