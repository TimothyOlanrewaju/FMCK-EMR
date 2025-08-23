import React from 'react'

const UserPreview = () => {
  return (
    <>
    <div className="bg-light min-vh-100 py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10 col-xl-8">
              <div 
                className="card" 
                style={{ 
                  borderRadius: '15px', 
                  boxShadow: '0 8px 30px rgba(0,0,0,0.1)', 
                  border: 'none' 
                }}
              >
                {/* Profile Header */}
                <div 
                  style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    borderRadius: '15px 15px 0 0',
                    color: 'white',
                    padding: '2rem 0'
                  }}
                >
                  <div className="container-fluid">
                    <div className="row align-items-center">
                      {/* Profile Image - Left Aligned */}
                      <div className="col-md-4 text-center text-md-start">
                        <img 
                          src="https://images.unsplash.com/photo-1494790108755-2616b9c88096?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80"
                          alt="Profile Picture" 
                          className="rounded-circle"
                          style={{
                            width: '200px',
                            height: '200px',
                            objectFit: 'cover',
                            border: '4px solid #fff',
                            boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
                          }}
                        />
                      </div>
                      
                      {/* Profile Info - Right Side */}
                      <div className="col-md-8 text-center text-md-start mt-3 mt-md-0">
                        <h2 className="mb-1">Sarah Johnson</h2>
                        <p className="mb-2 opacity-75">UX/UI Designer</p>
                        <p className="mb-3 opacity-75">San Francisco, CA</p>
                        
                        {/* Social Links */}
                        <div className="mb-3">
                          <a 
                            href="#" 
                            title="LinkedIn"
                            className="d-inline-flex align-items-center justify-content-center rounded-circle text-decoration-none me-2"
                            style={{
                              width: '40px',
                              height: '40px',
                              backgroundColor: '#f8f9fa',
                              color: '#6c757d',
                              transition: 'all 0.3s ease'
                            }}
                          >
                            <i className="ri-linkedin-fill"></i>
                          </a>
                          <a 
                            href="#" 
                            title="Twitter"
                            className="d-inline-flex align-items-center justify-content-center rounded-circle text-decoration-none me-2"
                            style={{
                              width: '40px',
                              height: '40px',
                              backgroundColor: '#f8f9fa',
                              color: '#6c757d',
                              transition: 'all 0.3s ease'
                            }}
                          >
                            <i className="ri-twitter-fill"></i>
                          </a>
                          <a 
                            href="#" 
                            title="GitHub"
                            className="d-inline-flex align-items-center justify-content-center rounded-circle text-decoration-none me-2"
                            style={{
                              width: '40px',
                              height: '40px',
                              backgroundColor: '#f8f9fa',
                              color: '#6c757d',
                              transition: 'all 0.3s ease'
                            }}
                          >
                            <i className="ri-github-fill"></i>
                          </a>
                          <a 
                            href="#" 
                            title="Portfolio"
                            className="d-inline-flex align-items-center justify-content-center rounded-circle text-decoration-none me-2"
                            style={{
                              width: '40px',
                              height: '40px',
                              backgroundColor: '#f8f9fa',
                              color: '#6c757d',
                              transition: 'all 0.3s ease'
                            }}
                          >
                            <i className="ri-globe-line"></i>
                          </a>
                        </div>
                        
                        <button 
                          className="btn text-white"
                          style={{
                            background: 'linear-gradient(45deg, #667eea, #764ba2)',
                            border: 'none',
                            borderRadius: '25px',
                            padding: '10px 30px',
                            transition: 'all 0.3s ease'
                          }}
                        >
                          <i className="ri-edit-line me-2"></i>
                          Edit Profile
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Profile Body */}
                <div className="card-body p-4">
                  <div className="row">
                    {/* Personal Information */}
                    <div className="col-lg-6">
                      <h5 className="mb-4">
                        <i className="ri-user-line me-2 text-primary"></i>
                        Personal Information
                      </h5>
                      
                      <div className="d-flex align-items-start py-3 border-bottom">
                        <span className="fw-semibold text-secondary me-3" style={{ minWidth: '120px' }}>
                          Full Name:
                        </span>
                        <span className="text-muted">Sarah Elizabeth Johnson</span>
                      </div>
                      
                      <div className="d-flex align-items-start py-3 border-bottom">
                        <span className="fw-semibold text-secondary me-3" style={{ minWidth: '120px' }}>
                          Email:
                        </span>
                        <span className="text-muted">sarah.johnson@example.com</span>
                      </div>
                      
                      <div className="d-flex align-items-start py-3 border-bottom">
                        <span className="fw-semibold text-secondary me-3" style={{ minWidth: '120px' }}>
                          Phone:
                        </span>
                        <span className="text-muted">+1 (555) 123-4567</span>
                      </div>
                      
                      <div className="d-flex align-items-start py-3 border-bottom">
                        <span className="fw-semibold text-secondary me-3" style={{ minWidth: '120px' }}>
                          Date of Birth:
                        </span>
                        <span className="text-muted">March 15, 1992</span>
                      </div>
                      
                      <div className="d-flex align-items-start py-3 border-bottom">
                        <span className="fw-semibold text-secondary me-3" style={{ minWidth: '120px' }}>
                          Gender:
                        </span>
                        <span className="text-muted">Female</span>
                      </div>
                      
                      <div className="d-flex align-items-start py-3">
                        <span className="fw-semibold text-secondary me-3" style={{ minWidth: '120px' }}>
                          Address:
                        </span>
                        <span className="text-muted">123 Market Street, San Francisco, CA 94105</span>
                      </div>
                    </div>
                    
                    {/* Professional Information */}
                    <div className="col-lg-6 mt-4 mt-lg-0">
                      <h5 className="mb-4">
                        <i className="ri-briefcase-line me-2 text-primary"></i>
                        Professional Information
                      </h5>
                      
                      <div className="d-flex align-items-start py-3 border-bottom">
                        <span className="fw-semibold text-secondary me-3" style={{ minWidth: '120px' }}>
                          Position:
                        </span>
                        <span className="text-muted">Senior UX/UI Designer</span>
                      </div>
                      
                      <div className="d-flex align-items-start py-3 border-bottom">
                        <span className="fw-semibold text-secondary me-3" style={{ minWidth: '120px' }}>
                          Company:
                        </span>
                        <span className="text-muted">TechFlow Solutions</span>
                      </div>
                      
                      <div className="d-flex align-items-start py-3 border-bottom">
                        <span className="fw-semibold text-secondary me-3" style={{ minWidth: '120px' }}>
                          Experience:
                        </span>
                        <span className="text-muted">5+ Years</span>
                      </div>
                      
                      <div className="d-flex align-items-start py-3 border-bottom">
                        <span className="fw-semibold text-secondary me-3" style={{ minWidth: '120px' }}>
                          Department:
                        </span>
                        <span className="text-muted">Design Team</span>
                      </div>
                      
                      <div className="d-flex align-items-start py-3 border-bottom">
                        <span className="fw-semibold text-secondary me-3" style={{ minWidth: '120px' }}>
                          Employee ID:
                        </span>
                        <span className="text-muted">EMP-2019-0156</span>
                      </div>
                      
                      <div className="d-flex align-items-start py-3">
                        <span className="fw-semibold text-secondary me-3" style={{ minWidth: '120px' }}>
                          Status:
                        </span>
                        <span 
                          className="badge text-white"
                          style={{
                            background: 'linear-gradient(45deg, #667eea, #764ba2)',
                            border: 'none'
                          }}
                        >
                          Active
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Bio Section */}
                  <div className="row mt-5">
                    <div className="col-12">
                      <h5 className="mb-3">
                        <i className="ri-file-text-line me-2 text-primary"></i>
                        About Me
                      </h5>
                      <p className="text-muted">
                        Passionate UX/UI Designer with over 5 years of experience creating intuitive and user-centered digital experiences. 
                        I specialize in transforming complex problems into simple, beautiful, and intuitive designs. My expertise includes 
                        user research, wireframing, prototyping, and visual design. I'm dedicated to creating designs that not only look 
                        great but also solve real user problems and drive business results.
                      </p>
                    </div>
                  </div>
                  
                  {/* Skills Section */}
                  <div className="row mt-4">
                    <div className="col-12">
                      <h5 className="mb-3">
                        <i className="ri-stack-line me-2 text-primary"></i>
                        Skills
                      </h5>
                      <div className="d-flex flex-wrap gap-2">
                        <span className="badge bg-light text-dark border px-3 py-2">UI/UX Design</span>
                        <span className="badge bg-light text-dark border px-3 py-2">Figma</span>
                        <span className="badge bg-light text-dark border px-3 py-2">Adobe Creative Suite</span>
                        <span className="badge bg-light text-dark border px-3 py-2">Prototyping</span>
                        <span className="badge bg-light text-dark border px-3 py-2">User Research</span>
                        <span className="badge bg-light text-dark border px-3 py-2">HTML/CSS</span>
                        <span className="badge bg-light text-dark border px-3 py-2">JavaScript</span>
                        <span className="badge bg-light text-dark border px-3 py-2">Design Systems</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default UserPreview
