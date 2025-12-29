import pic1 from "../assets/bg-photos/pic1.png";
import pic2 from "../assets/bg-photos/pic2.jpg";
import pic3 from "../assets/bg-photos/pic3.jpg";
// import pic4 from "../assets/bg-photos/pic4.png";

function Back() {
  return (
    <div id="back" className="w-full h-[90vh] relative pointer-events-none">
      {[pic1,pic2,pic3].map((pic, i) => (
        <img
          key={i}
          src={pic}
          alt={`background ${i + 1}`}
          className={`w-full h-full object-cover absolute top-0 left-0 transition-opacity duration-1000 ${
            i === 0 ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}

export default Back;
