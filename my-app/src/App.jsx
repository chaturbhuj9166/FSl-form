import React, { useState } from "react";
import "./index.css";

const App = () => {
  const [photoFront, setPhotoFront] = useState(null);
  const [photoBack, setPhotoBack] = useState(null);

  const [localAddress, setLocalAddress] = useState("");
  const [permanentAddress, setPermanentAddress] = useState("");
  const [sameAddress, setSameAddress] = useState(false);

  const [userType, setUserType] = useState("student");

  const [course, setCourse] = useState("Other");
  const [hearAbout, setHearAbout] = useState("");
  const [friendName, setFriendName] = useState("");
  const [agree, setAgree] = useState(false);
  const [showToggle, setShowToggle] = useState(false);

  function handleChange(e) {
    setUserType(e.target.value);
  }

  function handleAddressCheck(e) {
    const checked = e.target.checked;
    setSameAddress(checked);

    if (checked) {
      setPermanentAddress(localAddress);
    } else {
      setPermanentAddress("");
    }
  }
  function addFront(e) {
    let file = e.target.files[0];
    let pic = URL.createObjectURL(file);
    setPhotoFront(pic);
  }

  function addBack(e) {
    let file = e.target.files[0];
    let pic = URL.createObjectURL(file);
    setPhotoBack(pic);
  }

  function updateLocalAddress(e) {
    setLocalAddress(e.target.value);

    if (sameAddress) {
      setPermanentAddress(e.target.value);
    }
  }
  function handleAgreeToggle() {
    setShowToggle(true);
  }

  function closePopup() {
    setAgree(false);
    setShowToggle(false);
  }
  function acceptTerms() {
    setAgree(true);
    setShowToggle(false);
  }

  return (
    <>
      <form action="">
        <div className="firstform">
          <h2>Personal Details</h2>

          <form>
            <label>Name</label>
            <input type="text" placeholder="Name" required />

            <label>Email</label>
            <input type="email" placeholder="Email" required />

            <label>Phone</label>
            <input type="number" placeholder="Phone" required />

            <label>Date of Birth</label>
            <input type="date" />

            <label>Gender</label>

            <label>
              <input type="radio" name="gender" value="male" />
              Male
            </label>

            <label>
              <input type="radio" name="gender" value="female" />
              Female
            </label>

            <label>
              <input type="radio" name="gender" value="other" />
              Other
            </label>

            <p>Aadhaar Card</p>

            <label>Aadhaar Front</label>
            <input type="file" accept="image/*" onChange={addFront} required />
            {photoFront && <img src={photoFront} alt="front-preview" />}

            <label>Aadhaar Back</label>
            <input type="file" accept="image/*" onChange={addBack} required />
            {photoBack && <img src={photoBack} alt="back-preview" />}
          </form>
        </div>

        <div className="secform">
          <p>Parent / Guardian Details</p>
          <form>
            <label>Parent / Guardian Name</label>
            <input type="text" placeholder="Enter name" />

            <label>Parent / Guardian Number</label>
            <input type="number" placeholder="Enter number" />
          </form>
        </div>

        <div>
          <p>Residential Details</p>
          <form>
            <label>Local Address</label>
            <input
              type="text"
              placeholder="Enter local address"
              value={localAddress}
              onChange={updateLocalAddress}
            />

            <label>
              <input
                type="checkbox"
                checked={sameAddress}
                onChange={handleAddressCheck}
              />
              Permanent address is the same as local address
            </label>

            <label>Permanent Address</label>
            <input
              type="text"
              placeholder="Enter permanent address"
              value={permanentAddress}
              onChange={(e) => setPermanentAddress(e.target.value)}
              disabled={sameAddress}
            />
          </form>
        </div>

        <div className="secthree">
          <p>Educational Details</p>
          <form>
            <label>Are you a:</label>

            <label>
              Student
              <input
                type="radio"
                name="userType"
                value="student"
                checked={userType === "student"}
                onChange={handleChange}
              />
            </label>

            <label>
              Working Professional
              <input
                type="radio"
                name="userType"
                value="working"
                checked={userType === "working"}
                onChange={handleChange}
              />
            </label>

            {userType === "student" && (
              <div className="StudentDiv">
                <label>Last Attained Qualification</label>
                <input type="text" placeholder="Enter qualification" />

                <label>Year</label>
                <input type="text" placeholder="Enter completion year" />

                <label>College / University</label>
                <input type="text" placeholder="Enter college name" />
              </div>
            )}

            {userType === "working" && (
              <div className="WorkingDiv">
                <label>Designation</label>
                <input type="text" placeholder="Enter your designation" />

                <label>Company</label>
                <input type="text" placeholder="Enter company name" />
              </div>
            )}
          </form>
        </div>

        <div className="courseBox">
          <h3>Course Details</h3>
          <label htmlFor="">course</label>
          <select value={course} onChange={(e) => setCourse(e.target.value)}>
            <option value="Digital Marketing">Digital Marketing</option>
            <option value="Full Stack Development">
              Full Stack Development
            </option>
            <option value="Graphic Design">Graphic Design</option>
            <option value="Node js">Node js</option>
            <option value="Photoshop">Photoshop</option>
            <option value="PHP">PHP</option>
            <option value="Python">Python</option>
            <option value="React JS">React JS</option>
            <option value="Web Design">Web Design</option>
            <option value="Other Course">Other Course</option>
          </select>
          {course === "Other Course" && (
            <div className="course">
              <label>Enter your course</label>
              <input type="text" placeholder="Enter the course name" required />
            </div>
          )}

          <p>How did you hear about us?</p>

          <div className="hearBox">
            <label>
              <input
                type="radio"
                name="hear"
                value="Google"
                onChange={(e) => setHearAbout(e.target.value)}
              />
              Google
            </label>

            <label>
              <input
                type="radio"
                name="hear"
                value="LinkedIn"
                onChange={(e) => setHearAbout(e.target.value)}
              />
              LinkedIn
            </label>

            <label>
              <input
                type="radio"
                name="hear"
                value="Instagram"
                onChange={(e) => setHearAbout(e.target.value)}
              />
              Instagram
            </label>

            <label>
              <input
                type="radio"
                name="hear"
                value="College TPO"
                onChange={(e) => setHearAbout(e.target.value)}
              />
              College TPO
            </label>

            <label>
              <input
                type="radio"
                name="hear"
                value="Friend"
                
                onChange={(e) => setHearAbout(e.target.value)}
              />
              Friend
            </label>
          </div>

          {hearAbout === "Friend" && (
            <label htmlFor="">
              {" "}
              friend name
              <input
                required
                type="text"
                placeholder="Enter your friend's name"
                value={friendName}
                onChange={(e) => setFriendName(e.target.value)}
              />
            </label>
          )}
        </div>

        <div className="fotter">
          <div className="terms-box">
            <label className="switch">
              <input
                type="checkbox"
                checked={agree}
                onChange={handleAgreeToggle}
              />
              <span className="slider"></span>
            </label>

            <p>
              By clicking submit, you agree to our
              <a href="">Terms & Conditions</a>
            </p>
          </div>

          {showToggle && (
            <div className="showtoggle">
              <p>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                Doloribus rerum, expedita magnam perspiciatis autem laboriosam
                neque dignissimos fugit nostrum blanditiis alias.
              </p>

              <div className="btns">
                <button onClick={acceptTerms}>Agree</button>
                <button onClick={closePopup}>Close</button>
              </div>
            </div>
          )}

          <button
            type="submit"
            className={`submit-btn ${agree ? "enabled" : ""}`}
            disabled={!agree}
          >
            Submit
          </button>
        </div>
      </form>
    </>
  );
};

export default App;
