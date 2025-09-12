import React, { Fragment } from 'react';


import Slider from 'react-slick';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

function Home() {

  const sliderSettings = { 
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
};

const servicesSliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
        {
            breakpoint: 1024,
            settings: {
                slidesToShow: 2,
            }
        },
        {
            breakpoint: 768,
            settings: {
                slidesToShow: 1,
            }
        }
    ]
};
    return(
      <Fragment>
         <div>

         {/*<div id="js-preloader" className="js-preloader">
          <div className="preloader-inner">
            <span className="dot"></span>
            <div className="dots">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div> */}

        <header className="header-area header-sticky wow slideInDown" data-wow-duration="0.75s" data-wow-delay="0s">
          <div className="container">
            <div className="row">
              <div className="col-12">
                <nav className="main-nav">

                  <a href="index.html" className="Logo">
                    <img src="assets/images/Brand-Corridor-Logo1-03.png" alt="" />
                  </a>

                  <ul className="nav">
                    <li className="scroll-to-section"><a href="#top" className="active">Home</a></li>
                    <li className="scroll-to-section"><a href="#services">Services</a></li>
                    <li className="scroll-to-section"><a href="#about">About</a></li>
                    <li className="scroll-to-section"><a href="#portfolio">Portfolio</a></li>
                    <li className="scroll-to-section"><a href="#blog">Blog</a></li>
                    <li className="scroll-to-section"><div className="main-red-button-hover"><a href="#contact">Contact Us </a></div></li>
                    
                  </ul>
                  <a className='menu-trigger' href='#menu' aria-label="Menu Trigger">
                    <span>Menu</span>
                  </a>
                </nav>
              </div>
            </div>
          </div>
        </header>

        <div className="main-banner" id="top">
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="row">
                  <div className="col-lg-6 align-self-center">
                     <Slider {...sliderSettings}>
                      <div className="item header-text">
                        <h6>WELCOME TO BRAND CORRIDOR</h6>
                        <h2>SHOOTS <em>WITH </em> CREATIVITY!</h2>
                        <p>  We capture moments with passion and creativity,
                          transforming memories into timeless stories with an artistic touch..</p>
                        <div className="down-buttons">
                          <div className="main-blue-button-hover">
                            <a href="#contact">Message Us Now</a>
                          </div>
                          <div className="call-button">
                            <a href="#contact"><i className="fa fa-phone"></i> +94 70 611 7777</a>
                          </div>
                        </div>
                      </div>
                      <div className="item header-text">
                        <h2>CONTENT <em>MARKETING</em> SOLUTION! <span></span></h2>
                        <p> We provide strategic content marketing solutions that help your brand reach the right audience,
                          engage customers effectively, and drive measurable growth online..</p>
                        <div className="down-buttons">
                          <div className="main-blue-button-hover">
                            <a href="#services">Our Services</a>
                          </div>
                          <div className="call-button">
                            <a href="#contact"><i className="fa fa-phone"></i>+94 70 611 7777</a>
                          </div>
                        </div>
                      </div>
                      <div className="item header-text">
                        <h2>LEARN <em>CREATIVE </em> STRATEGIES FOR <span> GROWTH !</span></h2>
                        <p>Please <a rel="nofollow noreferrer" href="https://www.paypal.me/templatemo" target="_blank">Explore our tutorials for practical tips,
                          step-by-step guidance, and creative solutions to help your business thrive online.</a></p>
                        <div className="down-buttons">
                          <div className="main-blue-button-hover">
                            <a href="#blog">Watch Blogs</a>
                          </div>
                          <div className="call-button">
                            <a href="#contact"><i className="fa fa-phone"></i> +94 70 611 7777</a>
                          </div>
                        </div>
                      </div>
                      <div className="item header-text">
                        <h2>VFX <em> & CG</em> COMMERCIALS <span></span></h2>
                        <p> We craft stunning VFX and CG commercials that bring your ideas to life,
                          combining cutting-edge technology with creative storytelling to captivate audiences.</p>
                        <div className="down-buttons">
                          <div className="main-blue-button-hover">
                            <a href="#services">Our Services</a>
                          </div>
                          <div className="call-button">
                            <a href="#contact"><i className="fa fa-phone"></i>+94 70 611 7777</a>
                          </div>
                        </div>
                      </div>
                      </Slider>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div id="services" className="our-services section">
          <div className="services-right-dec">
            <img src="assets/images/services-right-dec.png" alt="" />
          </div>
          <div className="container">
            <div className="services-left-dec">
              <img src="assets/images/services-left-dec.png" alt="" />
            </div>
            <div className="row">
              <div className="col-lg-6 offset-lg-3">
                <div className="section-heading">
                  <h2>GET YOUR <em>BUSINESS SUCCESS </em> WITH <span>EXPERIENTIAL MARKETING</span></h2>
                  <span>Our Services</span>
                </div>
              </div>
            </div>

            <div className="row">
              <div className="col-lg-12">
                 <Slider {...servicesSliderSettings}>
                  <div className="item">
                    <h4>MARTECH & ADTECH </h4>
                    <div className="icon"><img src="assets/images/service-icon-01.png" alt="" /></div>
                    <p>"In today’s fast-changing digital marketing world, leveraging MarTech and AdTech is essential for business growth."</p>
                  </div>
                  <div className="item">
                    <h4>EXPERIENTIAL MARKETING </h4>
                    <div className="icon"><img src="assets/images/service-icon-02.png" alt="" /></div>
                    <p>"Experiential marketing focuses on creating memorable, engaging experiences that deeply connect customers with your brand."</p>
                  </div>
                  <div className="item">
                    <h4>SOCIAL MEDIA MARKETING </h4>
                    <div className="icon"><img src="assets/images/service-icon-03.png" alt="" /></div>
                    <p>Social media management integrates digital strategy, content creation to enhance brand visibility and engagement</p>
                  </div>
                  <div className="item">
                    <h4>DIGITAL EXPERIENCE </h4>
                    <div className="icon"><img src="assets/images/service-icon-04.png" alt="" /></div>
                    <p>Digital experience focuses on creating seamless and engaging interactions across online platforms to enhance user satisfaction and brand impact.</p>
                  </div>
                  <div className="item">
                    <h4>DATA SCIENCE AND BIG DATA </h4>
                    <div className="icon"><img src="assets/images/service-icon-01.png" alt="" /></div>
                    <p>Leverage data science and big data technologies to uncover insights, drive smarter decisions, and create impactful business strategies.</p>
                  </div>
                  <div className="item">
                    <h4>BRAND STRATEGY AND IDENTITY </h4>
                    <div className="icon"><img src="assets/images/service-icon-02.png" alt="" /></div>
                    <p>Develop strong brand strategies and identities that resonate with your audience, creating lasting recognition and value.</p>
                  </div>
                  <div className="item">
                    <h4>GAMES AND INTERACTIVE APP</h4>
                    <div className="icon"><img src="assets/images/service-icon-03.png" alt="" /></div>
                    <p>Design engaging games and interactive apps that provide immersive experiences, keeping users entertained and connected to your brand.</p>
                  </div>
                  <div className="item">
                    <h4>OUT OF HOME ADVERTISING </h4>
                    <div className="icon"><img src="assets/images/service-icon-04.png" alt="" /></div>
                    <p>Our out-of-home advertising campaigns reach audiences in impactful ways, combining creativity and location-based strategy for maximum visibility.</p>
                  </div>
                  <div className="item">
                    <h4>DIGITAL MEDIA PRODUCTION </h4>
                    <div className="icon"><img src="assets/images/service-icon-01.png" alt="" /></div>
                    <p>We produce high-quality digital media content, including videos, animations, and graphics, to communicate your brand story effectively.</p>
                  </div>
                  <div className="item">
                    <h4>SOCIAL, CREATIVE & STRATEGY </h4>
                    <div className="icon"><img src="assets/images/service-icon-02.png" alt="" /></div>
                    <p>We craft creative social strategies that engage audiences, strengthen your online presence, and drive measurable results for your brand.</p>
                  </div>
                  </Slider>
              </div>
            </div>
          </div>
        </div>

        <div id="about" className="about-us section">
          <div className="container">
            <div className="row">
              <div className="col-lg-6 align-self-center">
                <div className="left-image">
                  <img src="assets/images/00gs81ICDI_3.jpg" alt="" />
                </div>
              </div>
              <div className="col-lg-6">
                <div className="section-heading">
                  <h2>ABOUT <em> US </em>  </h2>
                  <p> We don’t just follow trends; we create them! Our team combines deep industry knowledge with creative thinking to design impactful campaigns that resonate and inspire action.
                    From ideation to execution, we ensure every strategy aligns seamlessly with your goals, celebrating your success as our own.
                    Driven by a passion for growth, we focus on measurable outcomes and real-time adaptation, empowering our clients to thrive in a competitive landscape.
                    Ready to transform your brand’s narrative? Join us at Brand Corridor, and let’s illuminate the path to your success together! Contact us today to start crafting your brand's success story!</p>
                  <div className="row">
                    <div className="col-lg-4">
                      <div className="fact-item">
                        <div className="count-area-content">
                          <div className="icon">
                            <img src="assets/images/service-icon-01.png" alt="" />
                          </div>
                          <div className="count-digit">90%</div>
                          <div className="count-title">Marketing</div>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-4">
                      <div className="fact-item">
                        <div className="count-area-content">
                          <div className="icon">
                            <img src="assets/images/service-icon-02.png" alt="" />
                          </div>
                          <div className="count-digit">85%</div>
                          <div className="count-title">Websites</div>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-4">
                      <div className="fact-item">
                        <div className="count-area-content">
                          <div className="icon">
                            <img src="assets/images/service-icon-03.png" alt="" />
                          </div>
                          <div className="count-digit">95%</div>
                          <div className="count-title">Satisfied Clients</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div id="portfolio" className="our-portfolio section">
          <div className="container">
            <div className="row">
              <div className="col-lg-6 offset-lg-3">
                <div className="section-heading  wow bounceIn" data-wow-duration="1s" data-wow-delay="0.2s">
                  <h2>See What Our Agency <em>Offers</em> &amp; What We <span>Provide</span></h2>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-lg-3 col-sm-6">
                <a href="#service">
                  <div className="item wow bounceInUp" data-wow-duration="1s" data-wow-delay="0.3s">
                    <div className="hidden-content">
                      <h4>Digital Marketing Production </h4>
                      <p>Our digital marketing expertise helped Samaposha strengthen its brand presence and engage audiences effectively..</p>
                    </div>
                    <div className="showed-content">
                      <img src="assets/images/portfolio-image.png" alt="" />
                    </div>
                    <div className="main-blue-button">
                        <a href="#top">Discover More</a>
                    </div>
                  </div>
                </a>
              </div>
              <div className="col-lg-3 col-sm-6">
                <a href="#service">
                  <div className="item wow bounceInUp" data-wow-duration="1s" data-wow-delay="0.4s">
                    <div className="hidden-content">
                      <h4>Brand strategy & identity </h4>
                      <p>The brand corridor serves as a bridge between aspirational brands and their target audiences. We design brand identities..</p>
                    </div>
                    <div className="showed-content">
                      <img src="assets/images/portfolio-image.png" alt="" />
                    </div>
                  </div>
                </a>
              </div>
              <div className="col-lg-3 col-sm-6">
                <a href="#service">
                  <div className="item wow bounceInUp" data-wow-duration="1s" data-wow-delay="0.5s">
                    <div className="hidden-content">
                      <h4>Digital Experince</h4>
                      <p>Brand Corridor aimed towards helping to create trending customer experience designed for specific demographics and help our clients.</p>
                    </div>
                    <div className="showed-content">
                      <img src="assets/images/portfolio-image.png" alt="" />
                    </div>
                  </div>
                </a>
              </div>
              <div className="col-lg-3 col-sm-6">
                <a href="#service">
                  <div className="item wow bounceInUp" data-wow-duration="1s" data-wow-delay="0.6s">
                    <div className="hidden-content">
                      <h4>Out of Home Advertising </h4>
                      <p>Brand Corridor aimed towards helping to create trending customer experience designed for specific demographics and help our clients ...</p>
                    </div>
                    <div className="showed-content">
                      <img src="assets/images/portfolio-image.png" alt="" />
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div id="pricing" className="pricing-tables">
          <div className="tables-left-dec">
            <img src="assets/images/tables-left-dec.png" alt="" />
          </div>
          <div className="tables-right-dec">
            <img src="assets/images/tables-right-dec.png" alt="" />
          </div>
          <div className="container">
            <div className="row">
              <div className="col-lg-6 offset-lg-3">
                <div className="section-heading">
                  <h2>Select a suitable <em>plan</em> for your next <span>projects</span></h2>
                  <span>Our Plans</span>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-lg-4">
                <div className="item first-item">
                  <h4>Basic Plan</h4>
                  <em>Per Month</em>
                  <span>$ 9.99</span>
                  <ul>
                    <li>Standard Feature</li>
                    <li>Another Grate Feature</li>
                    <li>Obsolete Feature</li>
                    <li>Excting Feature</li>
                  </ul>
                  <div className="main-blue-button-hover">
                    <a href="#service">Get Started</a>
                  </div>
                </div>
              </div>
              <div className="col-lg-4">
                <div className="item second-item">
                  <h4>Professional Plan</h4>
                  <em>Per Month</em>
                  <span>$ 59.99</span>
                  <ul>
                    <li>Standard Feature</li>
                    <li>Another Grate Feature</li>
                    <li>Obsolete Feature</li>
                    <li>Excting Feature</li>
                  </ul>
                  <div className="main-blue-button-hover">
                    <a href="#service">Get it Now</a>
                  </div>
                </div>
              </div>
              <div className="col-lg-4">
                <div className="item third-item">
                  <h4>Business Plan</h4>
                  <em>Per Month</em>
                  <span>$ 99.99</span>
                  <ul>
                    <li>Standard Feature</li>
                    <li>Another Grate Feature</li>
                    <li>Obsolete Feature</li>
                    <li>Excting Feature</li>
                  </ul>
                  <div className="main-blue-button-hover">
                    <a href="#service">Buy Now</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div id="blog" className="our-blog section">
          <div className="container">
            <div className="row">
              <div className="col-lg-6 wow fadeInDown" data-wow-duration="1s" data-wow-delay="0.25s">
                <div className="section-heading">
                  <h2>Check Out What Is <em>Trending</em> In Our Latest <span>News</span></h2>
                </div>
              </div>
              <div className="col-lg-6 wow fadeInDown" data-wow-duration="1s" data-wow-delay="0.25s">
              </div>
            </div>
            <div className="row">
              <div className="col-lg-6 wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.25s">
                <div className="left-image">
                  <a href='#service'>
                <img src="assets/images/samaposha.jpg" alt="Workspace Desktop" /></a>
                  <div className="info">
                    <div className="inner-content">
                      <ul>
                        <li><i className="fa fa-calendar"></i> 24 Mar 2025</li>
                        <li><i className="fa fa-users"></i> TemplateMo</li>
                        <li><i className="fa fa-folder"></i> Branding</li>
                      </ul>
                      <a href="#service"><h4>Blog-01 Samaposha-Brand-Corridor </h4></a>
                      <p>Brand Corridor is at the forefront of experiential marketing, specializing in developing strategies that create strong emotional connections between brands ...</p>
                      <div className="main-blue-button">
                        <a href="#top">Discover More</a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.25s">
                <div className="right-list">
                  <ul>
                    <li>
                      <div className="left-content align-self-center">
                        <span><i className="fa fa-calendar"></i> 14 May 2025</span>
                        <a href="#service"><h4>Blog-SLIM people's Awards-brandcorridor </h4></a>
                        <p>May 14, 2024 — Creative strategies for small business owners · The importance of insurance in today's financial planning..</p>
                      </div>
                      <div className="right-image">
                        <a href="#service"><img src="assets/images/awrd1.jpeg  " alt="" /></a>
                      </div>
                    </li>
                    <li>
                      <div className="left-content align-self-center">
                        <span><i className="fa fa-calendar"></i> 14 july 2025</span>
                        <a href="#service"><h4>Blog-Page 2- SLIM people's Awards- brandcorridor </h4></a>
                        <p>Understanding AI integration into your presentation · Business forum best practices for growth · Networking dynamics at business forums ...</p>
                      </div>
                      <div className="right-image">
                        <a href="#service"><img src="assets/images/slim1.png" alt="" /></a>
                      </div>
                    </li>
                    <li>
                      <div className="left-content align-self-center">
                        <span><i className="fa fa-calendar"></i> 06 August 2025</span>
                        <a href="#service"><h4>Degital Media &amp; Production</h4></a>
                        <p>Deliver high-quality digital media and production services that captivate audiences and enhance your brand’s online presence...</p>
                      </div>
                      <div className="right-image">
                        <a href="#service"><img src="assets/images/pro.jpg" alt="" /></a>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div id="contact" className="contact-us section">
          <div className="container">
            <div className="row">
              <div className="col-lg-7">
                <div className="section-heading">
                  <h2>CONTACT <em>US</em> </h2>
                  <div id="map">
                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.1111044875042!2d79.8895111745409!3d6.877290218951905!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae25b81c1c01a09%3A0x1c76967b50a81d0e!2sBrand%20Corridor%20(Pvt)%20Ltd.!5e0!3m2!1sen!2slk!4v1756033070810!5m2!1sen!2slk" width="600" height="450" style={{border:0}} allowFullScreen loading="lazy" title="Location Map"></iframe>
                    <span><i className="fa fa-phone"></i> <a href="#service">+94 70 611 7777<br />+94 71 111 2255</a></span>
                    <span><i className="fa fa-envelope"></i> <a href="#service">connect@brandcorridor.lk</a></span>
                  </div>
                </div>
              </div>
              <div className="col-lg-5 align-self-center">
                <form id="contact" action="" method="get">
                  <div className="row">
                    <div className="col-lg-12">
                      <fieldset>
                        <input type="text" name="name" id="name" placeholder="Name" autoComplete="on" required />
                      </fieldset>
                    </div>
                    <div className="col-lg-12">
                      <fieldset>
                        <input type='text' name="Message" id="Message" placeholder="Message" autoComplete="on" required />
                      </fieldset>
                    </div>
                    <div className="col-lg-12">
                      <fieldset>
                        <input type="email" name="email" id="email" pattern="[^ @]*@[^ @]*" placeholder="Your Email" required />
                      </fieldset>
                    </div>
                    <div className="col-lg-12">
                      <fieldset>
                        <input type="text" name="fa-phone" id="fa-phone" placeholder="fa-phone" required />
                      </fieldset>
                    </div>
                    <div className="col-lg-12">
                      <fieldset>
                        <button type="submit" id="form-submit" className="main-button">Submit</button>
                      </fieldset>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
        <div className="contact-dec">
          <img src="assets/images/contact-dec.png" alt="" />
        </div>
        <div className="service-left-dec">
          <img src="assets/images/service-left-dec.png" alt="" />
        </div>
      </div>
      <div className="footer-dec">
          <img src="assets/images/footer-dec.png" alt="" />
        </div><footer>
          <div className="container">
            <div className="row">
              <div className="col-lg-3">
                <div className="about footer-item">
                  <div className="logo">
                    <a href="#top"><img src="assets/images/Brand-Corridor-Logo1-03.png" alt="Brand Corridor Logo" /></a>
                  </div>
                  <a href="mailto:connect@brandcorridor.lk">connect@brandcorridor.lk</a>
                  <ul>
                    <li><a href="https://www.facebook.com/yourbrand" aria-label="Our Facebook Page"><i className="fa fa-facebook"></i></a></li>
                    <li><a href="https://twitter.com/yourbrand" aria-label="Our Twitter Page"><i className="fa fa-twitter"></i></a></li>
                    <li><a href="https://www.behance.net/yourbrand" aria-label="Our Behance Page"><i className="fa fa-behance"></i></a></li>
                    <li><a href="https://www.instagram.com/yourbrand" aria-label="Our Instagram Page"><i className="fa fa-instagram"></i></a></li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-3">
                <div className="services footer-item">
                  <h4>Services</h4>
                  <ul>
                    <li><a href="#clickme">Experiential Marketing</a></li>
                    <li><a href="#clickme">Digital Media Production </a></li>
                    <li><a href="#clickme">Social Media Marketing</a></li>
                    <li><a href="#clickme">Games & interactive App</a></li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-3">
                <div className="community footer-item">
                  <h4>Contact Us</h4>
                  <ul>
                    <li><a href="#clickme"><i className="fas fa-map-market-alt"></i>30/68/A, Longdon Place, Colombo 07</a></li>
                    <li><a href="#clickme"><i className="fas fa-phone-alt"></i>+94 70 611 7777</a></li>
                    <li><a href="#clickme"><i className="fas fa-phone-alt"></i>+94 71 111 2255</a></li>
                    <li><a href="#clickme"><i className="fas fa-envelope"></i>connect@brandcorridor.lk</a></li>
                  </ul>

                </div>
              </div>
              <div className="col-lg-3">
                <div className="subscribe-newsletters footer-item">
                  <h4>Subscribe Newsletters</h4>
                  <p>Get our latest news and ideas to your inbox</p>
                  <form action="#" method="get">
                    <input type="text" name="email" id="email" pattern="[^ @]*@[^ @]*" placeholder="Your Email" required="" />
                    <button type="submit" id="form-submit" className="main-button "><i className="fa fa-paper-plane-o"></i></button>
                  </form>
                </div>
              </div>
              <div className="col-lg-12">
                <div className="copyright">
                  <p>© Copyright 2025 - 2025 BRAND CORRIDOR
                    <br />
                    Designed by <a rel="nofollow" href="https://templatemo.com" title="free CSS templates">brand corridor</a></p>
                </div>
              </div>
            </div>
          </div>
        </footer>
       </Fragment>

    )
}

export default Home;
