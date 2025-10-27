const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-gradient-to-br from-[hsl(220,30%,8%)] via-[hsl(220,25%,12%)] to-[hsl(220,30%,8%)]">
      {/* Multiple atom structures */}
      <div className="atom-container atom-1">
        <div className="nucleus">
          <div className="nucleus-core" />
          <div className="nucleus-glow" />
        </div>
        <div className="orbit orbit-1">
          <div className="electron electron-1" />
        </div>
        <div className="orbit orbit-2">
          <div className="electron electron-2" />
        </div>
        <div className="orbit orbit-3">
          <div className="electron electron-3" />
        </div>
      </div>

      <div className="atom-container atom-2">
        <div className="nucleus">
          <div className="nucleus-core" />
          <div className="nucleus-glow" />
        </div>
        <div className="orbit orbit-1">
          <div className="electron electron-1" />
        </div>
        <div className="orbit orbit-2">
          <div className="electron electron-2" />
        </div>
      </div>

      <div className="atom-container atom-3">
        <div className="nucleus">
          <div className="nucleus-core" />
          <div className="nucleus-glow" />
        </div>
        <div className="orbit orbit-1">
          <div className="electron electron-1" />
        </div>
        <div className="orbit orbit-2">
          <div className="electron electron-2" />
        </div>
        <div className="orbit orbit-3">
          <div className="electron electron-3" />
        </div>
      </div>

      <style>{`
        .atom-container {
          position: absolute;
          opacity: 0.15;
        }

        .atom-1 {
          top: 10%;
          left: 15%;
          width: 400px;
          height: 400px;
        }

        .atom-2 {
          top: 60%;
          right: 10%;
          width: 300px;
          height: 300px;
        }

        .atom-3 {
          bottom: 15%;
          left: 50%;
          width: 350px;
          height: 350px;
        }

        .nucleus {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 30px;
          height: 30px;
        }

        .nucleus-core {
          position: absolute;
          width: 100%;
          height: 100%;
          background: radial-gradient(circle, hsl(210, 100%, 65%), hsl(280, 80%, 65%));
          border-radius: 50%;
          box-shadow: 0 0 20px hsl(210, 100%, 55%), 0 0 40px hsl(210, 100%, 55%, 0.5);
        }

        .nucleus-glow {
          position: absolute;
          width: 150%;
          height: 150%;
          top: -25%;
          left: -25%;
          background: radial-gradient(circle, hsl(210, 100%, 55%, 0.3), transparent 70%);
          border-radius: 50%;
          animation: pulse-glow 2s ease-in-out infinite;
        }

        @keyframes pulse-glow {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.1); }
        }

        .orbit {
          position: absolute;
          top: 50%;
          left: 50%;
          border: 1px solid hsl(210, 100%, 55%, 0.3);
          border-radius: 50%;
          transform: translate(-50%, -50%);
        }

        .orbit-1 {
          width: 120px;
          height: 120px;
          animation: rotate-orbit 8s linear infinite;
        }

        .orbit-2 {
          width: 200px;
          height: 200px;
          animation: rotate-orbit 12s linear infinite reverse;
          transform: translate(-50%, -50%) rotateX(60deg);
        }

        .orbit-3 {
          width: 280px;
          height: 280px;
          animation: rotate-orbit 16s linear infinite;
          transform: translate(-50%, -50%) rotateY(60deg);
        }

        @keyframes rotate-orbit {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }

        .electron {
          position: absolute;
          width: 12px;
          height: 12px;
          background: radial-gradient(circle, hsl(210, 100%, 70%), hsl(210, 100%, 55%));
          border-radius: 50%;
          box-shadow: 0 0 10px hsl(210, 100%, 60%), 0 0 20px hsl(210, 100%, 60%, 0.5);
        }

        .electron-1 {
          top: 0;
          left: 50%;
          transform: translate(-50%, -50%);
        }

        .electron-2 {
          top: 50%;
          right: 0;
          transform: translate(50%, -50%);
        }

        .electron-3 {
          bottom: 0;
          left: 50%;
          transform: translate(-50%, 50%);
        }

        @media (max-width: 768px) {
          .atom-container {
            opacity: 0.1;
          }
          .atom-1 { width: 250px; height: 250px; }
          .atom-2 { width: 200px; height: 200px; }
          .atom-3 { width: 220px; height: 220px; }
        }
      `}</style>
    </div>
  );
};

export default AnimatedBackground;
