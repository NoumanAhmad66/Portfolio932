import { gridItems } from "@/data/index";
import { BentoGridItem } from "./ui/BentoGrid";

const Grid = () => {
  return (
    <section id="about ">
      <div className="w-full py-20 mx-auto grid grid-cols-1 md:grid-cols-6 lg:grid-cols-5 md:grid-row-7 gap-4 lg:gap-8">
        {gridItems.map((item, i) => (
          <BentoGridItem
            id={item.id}
            key={i}
            title={item.title}
            description={item.description}
            // remove icon prop
            // remove original classname condition
            className={item.className}
            img={item.img}
            imgClassName={item.imgClassName}
            titleClassName={item.titleClassName}
            spareImg={item.spareImg}
          />
        ))}
      </div>
    </section>
  );
};

export default Grid;