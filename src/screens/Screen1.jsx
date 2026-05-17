import React from 'react';

function Screen1() {
  return (
    <main className="main-content">
      <div className="screen1-container card-shadow">
        <aside className="sidebar-maroon">
          <h2>Submission.<br/>Applications will close on the 15th December 2019.</h2>
        </aside>
        
        <section className="form-area">
          <h3>Your Details</h3>
          <form onSubmit={(e) => e.preventDefault()}>
            <div className="form-row">
              <div className="form-group">
                <label>First Name</label>
                <input type="text" placeholder="Enter your first name" />
              </div>
              <div className="form-group">
                <label>Last Name</label>
                <input type="text" placeholder="Enter your last name" />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" placeholder="Enter your email" />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Company</label>
                <input type="text" placeholder="Enter your company" />
              </div>
              <div className="form-group">
                <label>Job Title</label>
                <input type="text" placeholder="Enter your job title" />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Country</label>
                <select>
                  <option>Select Country</option>
                  <option>United Kingdom</option>
                  <option>United States</option>
                  <option>China</option>
                  <option>Other</option>
                </select>
              </div>
            </div>

            <div className="submit-btn-container">
              <button type="submit" className="btn btn-maroon">Submit Application</button>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}

export default Screen1;
