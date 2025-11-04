import React from "react";
import { Link } from "react-router-dom";

function AILearn() {
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-custom-gray navbar-dark py-3">
        <div className="container-fluid">
          {/* LearnHub (Left Side) */}
          <a className="navbar-brand ms-2" href="#">
            <i className="fas fa-brain me-2"></i> AIHub
          </a>

          {/* Navbar Toggle Button for Mobile */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Move navbar items to the right */}
          <ul className="navbar-nav ms-auto">
            <li className="nav-item me-3">
              <Link className="nav-link" to="/ai-enroll">
                <b>HOME</b>
              </Link>
            </li>
            <li className="nav-item me-3">
              <Link className="nav-link" to="#">
                <b>LEARN</b>
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/certify">
                <b>CERTIFY</b>
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      <div className="container">
        <div className="lesson d-flex justify-content-between align-items-center">
          <div>
            <h3>Week 1</h3>
            <p>Introduction to AI</p>
            <p>1.1 History and Foundations</p>
            <p>1.2 Types of AI Systems</p>
          </div>
          <button className="btn btn-sky-blue">Start</button>
        </div>
        <div className="lesson d-flex justify-content-between align-items-center">
          <div>
            <h3>Week 2</h3>
            <p>Machine Learning Basics</p>
            <p>2.1 Supervised Learning</p>
            <p>2.2 Unsupervised Learning</p>
          </div>
          <button className="btn btn-sky-blue">Start</button>
        </div>
        <div className="lesson d-flex justify-content-between align-items-center">
          <div>
            <h3>Week 3</h3>
            <p>Python for AI</p>
            <p>3.1 NumPy and Pandas</p>
            <p>3.2 Data Preprocessing</p>
          </div>
          <button className="btn btn-sky-blue">Start</button>
        </div>
        <div className="lesson d-flex justify-content-between align-items-center">
          <div>
            <h3>Week 4</h3>
            <p>Neural Networks</p>
            <p>4.1 Perceptrons and Activation Functions</p>
            <p>4.2 Backpropagation</p>
          </div>
          <button className="btn btn-sky-blue">Start</button>
        </div>
        <div className="lesson d-flex justify-content-between align-items-center">
          <div>
            <h3>Week 5</h3>
            <p>Deep Learning</p>
            <p>5.1 Convolutional Neural Networks</p>
            <p>5.2 Recurrent Neural Networks</p>
          </div>
          <button className="btn btn-sky-blue">Start</button>
        </div>
        <div className="lesson d-flex justify-content-between align-items-center">
          <div>
            <h3>Week 6</h3>
            <p>Natural Language Processing</p>
            <p>6.1 Text Processing and Embeddings</p>
            <p>6.2 Transformers and BERT</p>
          </div>
          <button className="btn btn-sky-blue">Start</button>
        </div>
        <div className="lesson d-flex justify-content-between align-items-center">
          <div>
            <h3>Week 7</h3>
            <p>Computer Vision</p>
            <p>7.1 Image Classification and Detection</p>
            <p>7.2 GANs and Image Generation</p>
          </div>
          <button className="btn btn-sky-blue">Start</button>
        </div>
        <div className="lesson d-flex justify-content-between align-items-center">
          <div>
            <h3>Week 8</h3>
            <p>AI Ethics and Applications</p>
            <p>8.1 Ethical Considerations</p>
            <p>8.2 Real-world AI Applications</p>
          </div>
          <button className="btn btn-sky-blue">Start</button>
        </div>
      </div>
    </>
  );
}

export default AILearn;
