import '../css/home.css'

 
export default function Home() {
  return (

    <div className="home">
    <div className="container   ">



      <div className="row text-center    ">

    
   
      <div className="zee-left col-md ">
        <h3 className="zee-subtitle">SOCIALS WITH ALIZEN</h3>
        <h1 className="zee-title">ALIZEN JUMA</h1>

        <p className="zee-desc">
         Computer Science Student | Web Developer | Network & System Admin | Hardware & Software Expert
        </p>

         <div className='col '>
              <a className="pe-2 text-white" href="mailto:jumaalizen8@gmail.com text-white "><i className="bi bi-envelope-at-fill"></i></a>
              <i className="bi bi-linkedin ps-3 text-primary"></i>
              <a className="pe-2 text-success" href="https://wa.me/254791477497 "><i className="bi bi-chat-dots-fill ps-3"></i></a>
              <a className="pe-2 text-white" href="https://github.com/Zenjuma "><i className="bi bi-github ps-3"></i></a>

            </div>

      </div>

  
      <div className="photo col-md ms-sm-4 w-100">
        <img
          src="/assets/photo1.jpg"       
          alt="Workspace"
          className="zee-workspace w-100"
        />

        <div className="zee">
          <img
            src="public/assets/zee.jpg"      
            alt="Profile"
            className="zee-profile"
          />
        </div>
      </div>
 
</div>

    </div>


</div>

  );
}
