import "./DancingSnowman.css";

function DancingSnowman() {
  return (
    <div className="snowman-dance">
      <div className="snowman-hat">
        <div className="hat-top"></div>
        <div className="hat-brim"></div>
      </div>

      <div className="snowman-head">
        <div className="snowman-eye left"></div>
        <div className="snowman-eye right"></div>

        <div className="snowman-nose"></div>
        <div className="snowman-smile"></div>
        <div className="snowman-cheek left"></div>
        <div className="snowman-cheek right"></div>
      </div>

      <div className="snowman-scarf"></div>

      <div className="snowman-body">
        <span className="snowman-button one"></span>
        <span className="snowman-button two"></span>
      </div>

      <div className="snowman-arm left-arm">
        <span></span>
      </div>

      <div className="snowman-arm right-arm">
        <span></span>
      </div>
    </div>
  );
}

export default DancingSnowman;
