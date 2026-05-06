import { motion, useScroll} from "motion/react";
import React from "react";

const App = () => {

  const {scrollYProgress} = useScroll();
  return (
    <>

    <motion.div className="w-full h-6 bg-green-800 fixed top-0 left-0" style={{scaleX: scrollYProgress}}></motion.div>
      <div className="main-section">
        <motion.div
          className="box"
          animate={{ x: 2000, rotate: 360 }}
          transition={{
            duration: 3,
            delay: 0.5,
            repeat: Infinity,
            ease: "anticipate",
          }}
        ></motion.div>

        <motion.img
          src="https://www.freepnglogos.com/uploads/tom-and-jerry-png/main-characters-tom-and-jerry-know-your-meme-11.png"
          alt="jerry"
          width={200}
          animate={{ x: 2000 }}
          transition={{
            duration: 3,
            delay: 0.5,
            repeat: Infinity,
            ease: "anitcipate",
          }}
        />
      </div>

      <div className="box-main">
        <motion.div
          className="box2"
          animate={{ x: [0, 800, 800, 0, 0], y: [0, 0, 300, 300, 0] }}
          transition={{
            duration: 5,
            delay: 0.5,
            repeat: Infinity,
            ease: "anticipate",
          }}
        ></motion.div>
      </div>
      <div className="box-main">
        <motion.div
          className="box2"
          whileHover={{ backgroundColor: "red" }}
          transition={{
            ease: "easeInOut",
          }}
        >
          Hover
        </motion.div>

        <motion.div
          className="box2"
          whileTap={{ scale: 0.5 }}
          transition={{
            ease: "easeInOut",
          }}
        >
          Tap
        </motion.div>

        <motion.div
          className="box2"
          drag
          whileDrag={{ scale: 0.8 }}
          transition={{
            ease: "easeInOut",
          }}
          dragConstraints={{ left: 0, right: 1000, top: 0, bottom: 0 }}
        >
          Drag
        </motion.div>

        <motion.div
          className="box2"
          drag
          whileDrag={{ scale: 0.8 }}
          transition={{
            ease: "easeInOut",
          }}
          dragConstraints={{ left: 0, right: 1000, top: 0, bottom: 0 }}
          dragDirectionLock="true"
        >
          Drag Lock
        </motion.div>
      </div>




      <div className="p-8">

        <h1 className="text-4xl">What is Lorem Ipsum?</h1>
        <p className="pt-2 font-mono">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</p>


        <h1 className="text-4xl">Why do we use it?</h1>
      <p className="pt-2 font-mono">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</p>


        <h1 className="text-4xl">Where does it come from?</h1>
      <p className="pt-2 font-mono">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</p>
        <p className="pt-2 font-mono">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Delectus esse aut, adipisci id distinctio at provident sint impedit quidem harum porro, quos neque nulla voluptates, dolor beatae eos dolorum! Modi esse voluptatem, optio dolores minus eveniet nisi error numquam dolor eum aut eius beatae possimus praesentium consectetur similique fugit fugiat? Accusamus sapiente sit autem in repudiandae unde pariatur id possimus delectus optio animi, corporis rerum veritatis distinctio, eveniet laudantium. Sunt iure ut eum odit ipsam? Nesciunt consequuntur ad culpa nulla vero. Sint voluptas tenetur autem quam pariatur recusandae neque illum veniam, dolore tempore hic dolor molestiae consequatur itaque sit assumenda, iusto cupiditate facere odio? Veniam perspiciatis cumque, expedita ipsam harum, labore illo atque, aliquid earum sequi dignissimos aut necessitatibus quos pariatur fugit repellendus eum voluptatem ex debitis! Fugit vitae blanditiis voluptatibus quaerat doloremque quod ratione magnam optio, quibusdam dolorem ducimus exercitationem similique voluptate placeat sunt possimus eum. Illo quo ut ex ducimus molestiae laboriosam et architecto, ipsa, sint nihil voluptatum sed sunt recusandae quisquam optio modi cum fuga consequuntur praesentium, necessitatibus aperiam numquam mollitia ab. Sequi incidunt in ut. Totam distinctio facilis earum, repellat voluptatum quas modi deleniti similique sunt accusantium libero quod. Provident commodi molestiae debitis ad obcaecati, voluptatem quidem nobis explicabo illum praesentium! Nostrum modi adipisci magni expedita dolore sit architecto. Suscipit voluptas enim sunt labore obcaecati aspernatur molestiae aliquid qui voluptate. In totam praesentium sapiente nemo cupiditate aut commodi harum vero consequuntur, perferendis inventore, culpa, deserunt reprehenderit minus eveniet repellendus dolore soluta assumenda temporibus saepe at id nisi molestias est. Voluptatem officiis perferendis error, quas culpa eligendi labore. Veritatis nihil error amet minima nisi repellendus ipsum modi iure quasi aspernatur magnam dicta atque commodi perferendis veniam numquam eligendi eos, nobis similique libero voluptatibus rem? Dolor velit soluta enim asperiores, harum ipsum quam illo ad reprehenderit? Officiis asperiores aspernatur dolor cumque saepe pariatur, et vitae ab. Incidunt dicta illum excepturi alias sit maxime eveniet ratione expedita, eum id ullam officiis corrupti explicabo unde eos aperiam temporibus adipisci harum quaerat sed nihil iusto soluta enim. Blanditiis iusto provident, quae impedit quo quis commodi atque? Ullam atque nihil dolore nobis consectetur odit aspernatur quia, at dolorum deleniti culpa delectus enim voluptates architecto laboriosam nostrum, esse ut harum incidunt autem! Praesentium maxime perferendis dolore! Rerum cupiditate modi praesentium incidunt, non nam illum ab, impedit cum et asperiores dolor hic ad laboriosam aliquid nihil expedita ea laudantium saepe? Velit, sapiente deleniti! Tenetur, aliquam. Quas suscipit illum similique tenetur rerum fuga, quos cupiditate atque, ea ullam magni adipisci quidem consequuntur perferendis, recusandae perspiciatis accusamus tempora enim aliquam assumenda laudantium aut sed corrupti! At doloremque non suscipit ab neque porro aliquid deserunt nihil voluptatem assumenda, nemo reprehenderit iste eaque perspiciatis numquam repellendus voluptatibus adipisci. Accusamus commodi magni numquam consequatur sed sunt ea laudantium eum, totam impedit tempore ut facilis, nesciunt dolorum odit, esse laboriosam velit fugit consequuntur quam quos beatae ipsum blanditiis! Corporis necessitatibus debitis molestiae aperiam sequi ex fugit numquam modi ducimus alias, delectus laboriosam quam labore excepturi, eveniet quae ab rem hic! Aliquid suscipit alias accusamus obcaecati porro fugiat excepturi eveniet ut cum. Nemo quia fuga eos, tempore repellendus sit ut saepe ex ratione accusantium odio harum cumque nostrum earum numquam distinctio corporis. Laboriosam accusamus, a mollitia repellat, debitis dolores sint odit aliquid provident ipsa saepe culpa iure doloribus amet nam eum tenetur enim neque commodi quas veniam quis nemo recusandae? Impedit quibusdam inventore ipsum! Minima deserunt consequuntur sit, temporibus deleniti, sint esse omnis laboriosam hic rem, reprehenderit cumque repellat atque laborum vitae nesciunt enim labore ipsum veniam soluta cupiditate? Cupiditate accusamus nihil alias accusantium rerum eveniet harum aperiam quidem deserunt ipsa tempore, ab, iusto reiciendis. Eos magni esse ullam amet natus distinctio illum necessitatibus ipsa adipisci repellendus quis similique commodi, accusamus dolorem asperiores a accusantium possimus repudiandae corporis? Animi asperiores a omnis rem beatae sunt? Consequatur fugiat a esse ex distinctio commodi cupiditate? Quos necessitatibus autem illo facere debitis magnam odio amet rerum ad mollitia ipsam fuga iure nihil placeat vel numquam hic, corporis reprehenderit, soluta nesciunt! Sunt et consectetur dolor maiores officia? Praesentium odit totam est soluta quia labore reprehenderit ducimus dolores quod dolor enim vel libero, recusandae provident quibusdam architecto debitis itaque repellendus quasi odio neque quaerat? Distinctio repellat quo quam, delectus rem atque. Unde provident ipsam quisquam, dolor consectetur soluta sapiente eum nesciunt consequuntur ducimus. Dolorum repellendus aliquam dicta, nam, veniam necessitatibus accusantium explicabo illum aperiam harum dolore optio reprehenderit deserunt quod. Corrupti itaque sint consequatur accusantium ex dolorem magni quidem, exercitationem unde iusto pariatur aut numquam quasi facilis repudiandae totam ullam voluptatum omnis et? At, eveniet veniam et sit atque ullam laudantium itaque non vitae similique aspernatur doloribus fuga pariatur tenetur dolorum quis eaque reiciendis accusantium? Fuga ab nihil, deserunt consequatur suscipit aperiam, magni sapiente aliquam ipsum esse est animi veniam laborum alias libero! Pariatur, accusantium dignissimos. Laborum inventore id, corporis aliquid consequuntur labore beatae? Minima officia in nostrum accusamus, adipisci impedit blanditiis voluptates ipsam quam expedita itaque dolores reiciendis laudantium animi. Velit, in dolorem, placeat harum rem itaque quam ipsam deserunt pariatur fugit modi qui, atque eos accusantium sapiente animi error necessitatibus sint incidunt enim. Quidem, temporibus cum doloremque nemo culpa dicta eaque adipisci necessitatibus minus dolores quia quisquam magni a officia, nam atque debitis quas voluptatem recusandae molestiae fuga nesciunt! Dolor nemo rem, aliquid hic, facere et dolorum sunt aut mollitia earum architecto sit quis aspernatur nam doloribus odit laboriosam! Libero voluptates repellendus maxime debitis temporibus? Expedita doloribus quaerat, illo pariatur soluta sunt debitis commodi ullam atque sequi? Laudantium modi, voluptates mollitia, est nemo saepe consequatur eligendi blanditiis similique voluptatum eaque quam laboriosam expedita esse fuga non tempora repellat temporibus adipisci. Saepe obcaecati reprehenderit non voluptatibus laborum consequatur, quae labore quisquam repudiandae eos ipsam eum doloremque sed minima inventore mollitia excepturi veritatis ipsa provident? Quae velit quis eum quisquam ipsa ex. Recusandae culpa delectus quibusdam nihil quia, porro expedita reprehenderit in dolore perferendis nostrum, natus sunt accusamus nisi. Maiores totam beatae quibusdam cum ipsum. Dolores quia voluptas, fuga pariatur voluptatum eveniet aut provident enim neque!</p>


      </div>



    </>
  );
};

export default App;
