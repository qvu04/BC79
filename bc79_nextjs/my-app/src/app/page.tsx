import Image from "next/image";
export default function Home() {
  return (
    <div className="text-red-500">
      Hello BC79
      <Image
        src="https://movienew.cybersoft.edu.vn/hinhanh/lat-mat-48h_gp01.jpg"
        width={500}
        height={500}
        alt="lat mat 8"
      />
      <Image
        src={"/images/bmwi7.webp"}
        alt="bwm"
        width={500}
        height={500}
      />
    </div>
  );
}
