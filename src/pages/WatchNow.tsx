// import React from 'react';
// import './WatchNow.css';

// const WatchNow: React.FC = () => {
//   return (
//     <section id="watchnow" className="video-section">
//       <h2>Watch Now</h2>
//       <div className="video-grid">
//         <video controls autoPlay muted loop onMouseEnter={(e) => e.currentTarget.pause()} onMouseLeave={(e) => e.currentTarget.play()}>
//           <source src="/s16.mp4" type="video/mp4" />
//           Your browser does not support the video tag.
//         </video>
//         <video controls autoPlay muted loop onMouseEnter={(e) => e.currentTarget.pause()} onMouseLeave={(e) => e.currentTarget.play()}>
//           <source src="/2026.mp4" type="video/mp4" />
//           Your browser does not support the video tag.
//         </video>
//         <video controls autoPlay muted loop onMouseEnter={(e) => e.currentTarget.pause()} onMouseLeave={(e) => e.currentTarget.play()}>
//           <source src="/c13.mp4" type="video/mp4" />
//           Your browser does not support the video tag.
//         </video>
//         <video controls autoPlay muted loop onMouseEnter={(e) => e.currentTarget.pause()} onMouseLeave={(e) => e.currentTarget.play()}>
//           <source src="/c14.mp4" type="video/mp4" />
//           Your browser does not support the video tag.
//         </video>
//       </div>
//     </section>
//   );
// };

// export default WatchNow;


import React from 'react';
import './WatchNow.css';

const WatchNow: React.FC = () => {
  return (
    <section id="watchnow" className="video-section">
      <h2>Watch Now</h2>
      <div className="video-grid">
        <video
          controls
          muted
          loop
          onMouseEnter={(e) => e.currentTarget.play()}
          onMouseLeave={(e) => e.currentTarget.pause()}
        >
          <source src="/s16.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <video
          controls
          muted
          loop
          onMouseEnter={(e) => e.currentTarget.play()}
          onMouseLeave={(e) => e.currentTarget.pause()}
        >
          <source src="/2026.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <video
          controls
          muted
          loop
          onMouseEnter={(e) => e.currentTarget.play()}
          onMouseLeave={(e) => e.currentTarget.pause()}
        >
          <source src="/c13.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <video
          controls
          muted
          loop
          onMouseEnter={(e) => e.currentTarget.play()}
          onMouseLeave={(e) => e.currentTarget.pause()}
        >
          <source src="/c14.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
    </section>
  );
};

export default WatchNow;