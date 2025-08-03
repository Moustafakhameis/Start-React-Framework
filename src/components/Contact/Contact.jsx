import contactCSS from "./Contact.module.css";

export default function Contact() {
  return (
    <>
      {" "}
      <div
        className={
          "d-flex justify-content- text-center vh-100" +
          " " +
          contactCSS.contact
        }
      >
        <div className={"text-center pt-4 mb-3" + " " + contactCSS.titleBoxColor}>
          <h1 className="text-uppercase m-0 fw-bold mt-3">contact section</h1>
          <div className="d-flex justify-content-center align-items-center mb-2">
            <div className={contactCSS.lineLeft + " me-3"}></div>
            <i class="fa-solid fa-star"></i>
            <div className={contactCSS.lineRight + " ms-3"}></div>
          </div>
        </div>

        <form action="#" className="w-50 p-3 mx-auto mt-5 text-start">
          <div className="form-floating mb-3">
            <input
              type="text"
              className={"form-control" + " " + contactCSS.inputBorder}
              id="floatingInput"
              placeholder="name@example.com"
            />
            <label for="floatingInput">Full Name</label>
          </div>
          <div className="form-floating mb-3">
            <input
              type="number"
              className={"form-control" + " " + contactCSS.inputBorder}
              id="floatingInput"
              placeholder="name@example.com"
            />
            <label for="floatingInput">User Age</label>
          </div>
          <div className="form-floating mb-3">
            <input
              type="email"
              className={"form-control" + " " + contactCSS.inputBorder}
              id="floatingInput"
              placeholder="name@example.com"
            />
            <label for="floatingInput">Email address</label>
          </div>
          <div className="form-floating">
            <input
              type="password"
              className={"form-control" + " " + contactCSS.inputBorder}
              id="floatingPassword"
              placeholder="Password"
            />
            <label for="floatingPassword">Password</label>
          </div>
          <button
            type="button"
            className={"btn btn-secondary mt-4 " + contactCSS.buttonAnimate}
          >
            Send Info
          </button>
        </form>
      </div>
    </>
  );
}
