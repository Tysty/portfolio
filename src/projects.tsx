import * as images from "./assets";
export const projects = [
  {
    id: "inrange",
    title: "In Range",
    desc: "A diabetes educational 3d isometric hack and slash game where you must fight robots and eat food to heal while maintaining your glucose levels with insulin.",
    dev_time: "3 months",
    team_size: "8",
    tools: "Unity Game Engine, C#",
    role: "Programmer",
    implementations: [
      "Player Movement",
      "Player Combat",
      "Enemy AI with multiple states and context based steering",
    ],
    retrospective: (
      <p>
        In Range was a project that I worked on for my alternative games class where we were assigned to create a game with an alternative purpose other than entertainment. The team decided on a game about type 1 diabetes and how to manage it because one of our members had the condition and could help interpret the gameplay mechanics.
        <br />
        <br />
        My main role was to implement the player movement and combat mechanics. The team worked in 2-week agile sprints with regular stand-ups and retrospectives. When coding, I constantly had to consider accessibility and configuration because it would be handed over to the level/game designers for further development and tuning.
        <br />
        <br />
        When handling the enemy AI, we encountered a challenge where we wanted to make the levels to be procedurally generated which would not work well with unity's navmesh. I fixed this by using a technique called "context-based steering" which makes the enemy pick the best possible direction based on their environment and the player's position. Although the procedurally generated levels never got implemented, coding the states and pathfinding logic gave me more control over how the enemies behave than using a simple unity navmesh.
        <br />
        <br />
        Overall, this project taught me a lot about working in a team environment over a long period and how to implement mechanics that are easy for designers to use and tune. It also taught me what goes into implementing dynamic AI that can adapt to different environments and situations.
      </p>
    ),
    images: [
      images.InRangeTrailer,
      images.InRange2,
      images.InRange3,
      images.InRange4,
      images.InRange5,
    ],
    thumbnail: images.InRange1,
    link: (
      <a
        className="btn btn-primary"
        href="https://spacetuna.itch.io/in-range"
        target="_blank"
        rel="noopener noreferrer"
      >
        Play in itch.io
      </a>
    ),
  },
  {
    id: "grimfarmer",
    title: "The Grim Farmer",
    desc: "A game where you plant monster pumpkins during the day and slay them to harvest at night. Meet the quota of pumpkins before it's too late.",
    dev_time: "48 hours",
    team_size: "5",
    tools: "Unity Game Engine, C#",
    role: "Programmer",
    implementations: [
      "Developed fun enemy pumpkin AI with dynamic states and behaviors",
      "Architected and developed game manager system to seamlessly handle day/night cycle and UI events",
      "Handled animations and particle effects for the game",
    ],
    retrospective: (
      <p>
        The Grim Farmer was a fun project where I explored creating new enemy AI behaviors and managing more complex gameplay systems, particularly the day/night cycle and pumpkin quota system.
        <br />
        <br />
        For the enemy AI, I wanted to make the pumpkins feel more dynamic rather than simply moving toward the player. I came up with the idea of having them jump toward the player from a distance and lunge at them when nearby. This made their behavior less predictable and created more challenging encounters. I also made the AI highly customizable, allowing for quick adjustments and the creation of different enemy types, such as faster or stronger pumpkins.
        <br />
        <br />
        For the Game Manager, I implemented a singleton architecture and built a flexible event system that allowed other scripts to subscribe to events and respond accordingly. This made it easier to manage the day/night cycle, UI events, and pumpkin quota logic while keeping different gameplay systems modular and loosely coupled.
        Overall, this project taught me a lot about building flexible and modular game systems that are easy for designers to implement, adjust, and balance. It also reinforced the importance of making systems straightforward for other programmers to integrate with and build upon.
      </p>
    ),
    images: [
      images.grimfarmertrailer,
      images.grimfarmer2,
      images.grimfarmer3,
      images.grimfarmer4,
    ],
    thumbnail: images.grimfarmer1,
    link: (
      <a
        className="btn btn-primary"
        href="https://rmfandyplayz.itch.io/the-grim-farmer"
        target="_blank"
        rel="noopener noreferrer"
      >
        Play in itch.io
      </a>
    ),
  },
  {
    id: "prawnbrawl",
    title: "Prawn Brawl",
    desc: "Battle your friends across three unique maps and three action-packed game modes in this 2D local multiplayer crustacean showdown.",
    dev_time: "1 week",
    team_size: "Solo",
    tools: "Godot Game Engine, Aseprite",
    role: "Solo Developer",
    implementations: [
      "Intuitive Menu Selection",
      "Local Multiplayer System",
      "Player Controls",
      "Game State Management",
      "Game Art",
    ],
    retrospective: (
      <p>
        I hadn’t made a solo game in a while, but I wanted to challenge myself with something new.
        I decided to create a multiplayer game because I enjoy playing games with friends and 
        wanted to recreate that same experience for others. I implemented the core mechanics 
        within the first few days, which allowed me to spend the rest of my time playtesting and 
        polishing the game.
        <br />
        <br />
        Out of all the games I’ve made so far, this was the most challenging experience because I 
        got to immerse myself in every aspect of game development, from storytelling, art production, 
        programming to producing. Taking on these different roles gave me a deeper appreciation for 
        the challenges involved in each. It wasn’t about having complete control over every aspect, 
        but I was able to gain an experience in wearing multiple hats in order to make a great game. 
        It was overwhelming sometimes but rewarding in the end.
        <br />
        <br />
        At the game showcase, I got to see friends and strangers play my game together. It showed me 
        that a game can be more than just fun, I saw my game bringing people together, friends, family, 
        and even complete strangers in a shared and immersive experience. This was one of the most rewarding 
        parts of this project for me.
      </p>
    ),
    images: [images.prawn1, images.prawn2, images.prawn4, images.prawn3],
    thumbnail: images.PrawnThumb,
    link: (
      <a className="btn btn-primary" href="https://mappofu.itch.io/prawn-brawl" target="_blank" rel="noopener noreferrer">
        Play in itch.io
      </a>
    ),
  },
  {
    id: "snailspace",
    title: "Snail Space",
    desc: "An endless arcade-style game where you control a snail spaceship while destroying asteroids and enemy robot snails.",
    dev_time: "2 days",
    team_size: "7",
    tools: "Godot Game Engine",
    role: "Programmer",
    implementations: [
      "Main Menu",
      "Powerups",
      "Game over screen with score analytics",
    ],
    retrospective: (
      <p>
        For my first time using the Godot engine, I would say this project
        turned out very successful. The game had a simple concept of avoiding
        astroids in space with a snail space ship, so I focused on adding juice
        and making the mechanics satisfying to interact with.
        <br />
        <br />
        Although I mainly worked on the user interface, I gained valuable
        insights into how the Godot engine works and the fundamental mechanics
        I’ll use in future projects.
      </p>
    ),
    images: [images.snail1, images.SnailTrailer1, images.SnailTrailer2],
    thumbnail: images.SnailThumb,
    link: (
      <a className="btn btn-primary" href="https://anniedebry.itch.io/snail-space" target="_blank" rel="noopener noreferrer">
        Play in itch.io
      </a>
    ),
  },
  {
    id: "lastround",
    title: "Last Round",
    desc: "A turn-based deck-building roguelike shooter game where you strategically load a two-way revolver, spin the chamber, and time every shot to survive waves of enemies.",
    dev_time: "1 week",
    team_size: "5",
    tools: "Unity Game Engine, C#",
    role: "Programmer",
    implementations: [
      "Model-View-Controller(MVC) Code Architecture",
      "Game State Management",
      "Bullet Organization System",
      "Main Menu, Win Screen, Lose Screen, Scene Transitions",
      "Bullet Type Class Organization",
      "Entity (Enemy/Player) Class Organization",
      "Status Effect Management (Stun, Poison, Buff)",
    ],
    retrospective: (
      <p>
        This game was created for a 7-day game jam. For the game jam theme "Spin
        to Win," my team and I created a serious turn-based deck-building
        roguelike shooter where every decision matters. Players load a two-way
        revolver, spin the chamber, and strategically time each shot to survive
        relentless waves of enemies. My primary goal was to build a solid,
        scalable framework so I could spend the rest of the jam rapidly adding
        new features. I chose to structure the project using the
        Model-View-Controller (MVC) architecture, which made the codebase easier
        to maintain and debug. If an issue arose, I could quickly identify
        whether it originated in the model, view, or controller.
        <br />
        <br />
        With a strong foundation in place, our team had plenty of time to polish
        the game by adding sound effects, seamless transitions, and gameplay
        balancing. By the end of the game jam, we placed 6th out of more than
        11,000 participants and over 4,000 submissions.
      </p>
    ),
    images: [
      images.LastRound2,
      images.LastRound3,
      images.LastRound4,
      images.LastRound1,
    ],
    thumbnail: images.LastRoundTitle,
    link: (
      <a className="btn btn-primary" href="https://cilantro-lime-rice.itch.io/last-round" target="_blank" rel="noopener noreferrer">
        Play in itch.io
      </a>
    ),
  },
  {
    id: "molethroughearth",
    title: "Mole Through The Earth",
    desc: "A 2d platformer game where you dig and collect mole friends to reach the bottom of the earth.",
    dev_time: "48 hours",
    team_size: "6",
    tools: "Unity Game Engine, C#",
    role: "Programmer",
    implementations: [
      "Made player controller (movement, jumping, and interactions)",
      "Created mole friend follow system to prevent them from crowding in one spot",
      "Implemented game cutscenes and menu UI functionality",
      "Added game polish effects and gameplay juice (particle effects, animations, sound effects)"
    ],
    retrospective: (
      <p>
        For this project, our goal was to create a fun and engaging 2D platformer experience.
        Our game featured a digging mechanic to get through certain blocks, and a collecting mechanic 
        where players could gather mole friends while navigating through various platforming challenges.
        <br />
        <br />
        The main challenge with our project was to make our mechanics
        of platforming, digging, and collecting into a fun experience.
        Initially we found that while the game was functional, it lacked
        the fun and engagement we desired for the player. We resolved this by
        adding a global leaderboard to increase replayability and adding game 
        polish effects and gameplay juice to enhance the overall player experience.
        <br />
        <br />
        For this project I learned how to interpret gameplay mechanics from a design doc, adapt them to
        improve the player's experience and implement them effectively.
      </p>
    ),
    images: [images.molethroughearth2, images.molethroughearth3, images.molethroughearth4],
    thumbnail: images.molethroughearth1,
    link: (
      <a className="btn btn-primary" href="https://sbm5661.itch.io/moles-through-the-earth" target="_blank" rel="noopener noreferrer">
        Play in itch.io
      </a>
    ),
  },
  {
    id: "stickyssituation",
    title: "Sticky's Situation",
    desc: "A 2D active ragdoll platformer game, and the final project for the Carnegie Mellon National High School Game Academy Precollege program.",
    dev_time: "2 weeks",
    team_size: "5",
    tools: "Tools: Unity, C#",
    role: "Programmer",
    implementations: [
      "Player Movement",
      "Player abilities (shoot, grapple, shield)",
      "Dialogue system within the game",
      "Main menu and level selection screen",
      "Final boss",
    ],
    retrospective: (
      <p>
        Overall, the project was completed successfully, even if the game itself
        wasn’t entirely polished; it was silly, fun to play, and well received
        by those who tried it.
        <br />
        <br />
        Several areas needed improvement. The intended active ragdoll movement
        was too floppy, often causing glitches like the player’s feet getting
        stuck in walls; the grappling hook was overly stiff and jittery; and the
        user interface appeared warped due to limited testing across different
        window sizes. The story, delivered through text dialogue, felt
        disconnected from gameplay and lacked immersion, making the narrative
        difficult to follow.
        <br />
        <br />
        Despite working entirely remotely due to the Covid-19 shelter-in-place
        order, the team collaborated very well and stayed focused and aligned
        throughout development. If I were to remake the game, I would prioritize
        polishing core mechanics earlier and use tools like singletons, custom
        events, and scriptable objects to improve code structure and
        performance.
      </p>
    ),
    images: [images.StickyTrailer, images.sticky1, images.sticky2],
    thumbnail: images.stickyssituation,
    link: (
      <a className="btn btn-primary" href="https://mappofu.itch.io/stickys-situation" target="_blank" rel="noopener noreferrer">
        Play in itch.io
      </a>
    ),
  },
  {
    id: "dicediviners",
    title: "Dice Diviners",
    desc: "A 2d top-down wave fighting game where the player can roll the dice in order to summon new weapons.",
    dev_time: "1 week",
    team_size: "1",
    tools: "Godot Game Engine",
    role: "Programmer",
    implementations: [
      "Player Controls",
      "Player Weapons",
      "Random Weapon Dice Roll System",
      "Enemy AI",
      "Wave System",
    ],
    retrospective: (
      <p>
        This game was originally made in 2022 for a game jam, but I remade it in
        2025. In the remake, I revised many gameplay features that made the game
        much more fun to play. I utilized object oriented programming and
        composition to streamline the process of designing weapons and enemies.
        I am very proud of th result and plan to continue working on this game.
      </p>
    ),
    images: [images.dicedivinerstrailer, images.dicediviners2, images.dicediviners3],
    thumbnail: images.dicediviners1,
    link: (
      <a className="btn btn-primary" href="https://mappofu.itch.io/dice-diviners-remake" target="_blank" rel="noopener noreferrer">
        Play in itch.io
      </a>
    ),
  },
  {
    id: "bravethestorm",
    title: "Brave The Storm",
    desc: "A cozy fishing game where you can catch fish to store in an encyclopedia and do quests for the locals.",
    dev_time: "1 week",
    team_size: "3",
    tools: "Godot Game Engine",
    role: "Programmer",
    implementations: [
      "Fishing Mechanics",
      "Individual Fish Classes",
      "Quests",
      "Dialogue System",
      "Main Menu",
    ],
    retrospective: (
      <p>
        I had a lot of fun making this game. During development, I focused on
        making the game fun and animated. I wanted to make a system that was
        both fun and satisfying for the player. By mixing the animations with
        sounds and gameplay, I was able to present all the game elements in an
        expressive way. One thing I was very proud of was creating the reeling
        sound effect for fishing by recording myself using a zip tie and
        adjusting the pitch
      </p>
    ),
    images: [images.BraveTrailer, images.Brave1, images.Brave2, images.Brave3],
    thumbnail: images.BraveThumb,
    link: (
      <a className="btn btn-primary" href="https://mappofu.itch.io/brave-the-storm" target="_blank" rel="noopener noreferrer">
        Play in itch.io
      </a>
    ),
  },
  {
    id: "flurry",
    title: "Flurry",
    desc: "A reimagining of Qbert and a project for the Carnegie Mellon National High School Game Academy Precollege program.",
    dev_time: "2 weeks",
    team_size: "5",
    tools: "Tools: Unity, C#",
    role: "Programmer",
    implementations: [
      "Player Movement",
      "Snowflake hovering pad",
      "Win/lose conditions",
      "User Interface",
      "Flame, Egg, and Ice Cube enemy AI",
    ],
    retrospective: (
      <p>
        Remaking Qbert was a lot more intricate than I had originally thought. I
        remember disecting the Qbert game down to it's fine details in order to
        make a functional and faithful remake of the game. This game made me
        more aware of the details that players don't always notice, but make a
        huge difference in their experience. At the summer camp, I was slightly
        disappointed because I didn't get assigned a game I wanted such as 1942
        or frogger. However, I learned so much about creating fun and engaging
        games from making Flurry.
      </p>
    ),
    images: [images.FlurryTrailer, images.flurry],
    thumbnail: images.flurry,
    link: (
      <a className="btn btn-primary" href="https://mappofu.itch.io/flurry" target="_blank" rel="noopener noreferrer">
        Play in itch.io
      </a>
    ),
  },
  {
    id: "bullethellevator",
    title: "Bullet Hellevator",
    desc: "A game where you have to dodge projectiles while going up an elevator for 100 floors.",
    dev_time: "2 days",
    team_size: "5",
    tools: "Godot Game Engine",
    role: "Programmer",
    implementations: [
      "Player Controls and Logic",
      "Game Animations",
      "Main Menu and Game Over Screens",
    ],
    retrospective: (
      <p>
        Development of the game went very smoothly. This is partially because of
        the simplistic game, but also from the great chemistry with the team
        members. The development of the game was quick and we spent most of the
        time polishing the game to be fun to play despite it's simplicity.
        <br />
        <br />
        When we finished the game and published on itch.io, we spent around 30
        minutes playing it purely for enjoyment. We found that our game was very
        addicting and had a lot of fun trying to reach the end.
      </p>
    ),
    images: [images.BulletHellThumb],
    thumbnail: images.BulletHellThumb,
    link: (
      <a className="btn btn-primary" href="https://fourteendigits.itch.io/bullet-hellevator" target="_blank" rel="noopener noreferrer">
        Play in itch.io
      </a>
    ),
  },
  {
    id: "sternhall",
    title: "Escape: Stern Hall",
    desc: "A puzzle escape-room-like game with the twist of having a rising temperature that the player must maintain.",
    dev_time: "2 days",
    team_size: "7",
    tools: "Unity Game Engine, C#",
    role: "Lead Programmer",
    implementations: [
      "Player Movement",
      "Temperature System",
      "Door Keypad",
      "Fireaxe and Wood Breaking system",
      "Managed programmer task distribution and combined all mechanics together",
    ],
    retrospective: (
      <p>
        This was the first game that I made with a team. The final product
        turned out to be a fun puzzle game. From this project, I was able to
        learn the workflow that goes in to develop a complete product of a game.
      </p>
    ),
    images: [images.stern1, images.stern2, images.stern3],
    thumbnail: images.SternThumb,
    link: (
      <a href="https://digitalmediaacademy.itch.io/escape-stern-hall">
        Link to Escape: Stern Hall
      </a>
    ),
  },
  {
    id: "3dmodeling",
    title: "3D Modeling",
    desc: "3D models made in Blender.",
    dev_time: "",
    team_size: "",
    tools: "",
    role: "",
    implementations: [],
    retrospective: "",
    images: [],
    thumbnail: images.model2,
    link: <a></a>,
  },
  {
    id: "spriteeditor",
    title: "Sprite Editor",
    desc: "An application for creating sprites/animation and exporting them into image files.",
    dev_time: "2 weeks",
    team_size: "4",
    tools: "C++, QT",
    role: "Programmer",
    implementations: [
      "User Interface",
      "Sprite Canvas",
      "Paint Tool",
      "Eraser Tool",
      "Main Menu",
    ],
    retrospective: (
      <p>
        This project was an assignment for my Computer Science class. During
        development, I learned how the waterfall workflow operates and how to
        divide tasks among teammates while still maintaining a strong
        understanding of the overall codebase. The team held daily meetings to
        share progress and help each other solve challenging bugs. When
        integrating the code we had worked on individually, the process was
        seamless because of our collaboration and communication. The project was
        a major success and gave me valuable insight into how team environments
        function in a real work setting.
      </p>
    ),
    images: [images.sprite1, images.sprite2, images.sprite3, images.sprite4],
    thumbnail: images.sprite1,
    link: <a></a>,
  },
  {
    id: "teamsorter",
    title: "Game Jam Team Sorter",
    desc: "A program that uses an AI agent to automatically create balanced game jam teams with parameters such as participant skills, roles, and preferences.",
    dev_time: "1 week",
    team_size: "Solo",
    tools: "Python, Pandas",
    role: "Programmer",
    implementations: [
      "Google Sheets API connection",
      "Python Pandas data organization",
      "Team sorting AI agent",
      "AI agent API connection",
    ],
    retrospective: (
      <p>
        As an engineering officer in my game development club, I noticed that
        organizing teams from Google Form submissions was a very time-consuming
        and manual process. Club officers had to review individual applications,
        existing teams, skill levels, and preferences to create balanced game
        jam teams.
        <br />
        <br />
        To streamline this process, I developed a Python script in Google Colab
        that retrieves Google Form responses and uses API calls to a custom AI
        agent to generate balanced teams based on members’ skills and
        preferences. The program also formats the final team assignments into a
        Discord-ready announcement message.
        <br />
        <br />
        Although the system has not yet been used in an official game jam, I
        tested it using data from previous events, where it successfully
        organized balanced teams. This project strengthened my interest in AI
        agents and showed me how AI can be applied to solve practical
        organizational problems in software projects.
      </p>
    ),
    images: [images.sorter1, images.sorter2, images.sorter3],
    thumbnail: images.sorter1,
    link: <a></a>,
  },
  {
    id: "animeanalysis",
    title: "Anime Data Analysis",
    desc: "A data analysis on manga adapted anime compared to anime originals.",
    dev_time: "2 weeks",
    team_size: "Solo",
    tools: "Python, Pandas, Numpy, Matplotlib",
    role: "Data Scientist",
    implementations: [
      "API dataset collection of manga and anime",
      "Data cleaning, organization, and graphing",
      "Data analysis on manga-adapted anime compared to original anime",
    ],
    retrospective: (
      <p>
        This project was done for the final project of my data science class.
        Growing up watching anime, I've always been fascinated by how it has
        transformed from a niche hobby into a global cultural phenomenon. As the
        audience for anime has exploded worldwide, Japanese studios have had to
        make increasingly deliberate choices on whether to adapt an existing
        manga or innovate something new. Some of my favorite series are manga
        adaptations, while others are original creations, and I've often
        wondered whether one path tends to lead to greater success than the
        other.
        <br />
        <br />
        From my analysis, I found that anime adapted from manga tends to be more
        successful than original anime. If you want to know more about my
        analysis you can view my research paper by clicking the link above.
      </p>
    ),
    images: [images.anime1, images.anime2, images.anime3, images.anime4],
    thumbnail: images.anime1,
    link: (
      <a href="https://docs.google.com/document/d/1xNu_NAo9pnXiYCuz8Qc587sIH_uiyeQCt2ZT6BI_OaM/edit?usp=sharing">
        Link to Research Paper
      </a>
    ),
  },
  {
    id: "portfoliowebsite",
    title: "Personal Portfolio Website",
    desc: "My personal portfolio website using React.js to showcase my projects, technical skills, and experience in software development and game development and view examples of my work.",
    dev_time: "Ongoing",
    team_size: "Solo",
    tools: "HTML, CSS, Typescript, React, Motion.js, Github Pages, Figma",
    role: "Developer",
    implementations: [
      "Designed layout for the website in Figma",
      "Created React.js components to streamline adding projects to the portfolio",
      "Used motion.js to animate website",
    ],
    retrospective: (
      <p>
        I created this portfolio website because my previous portfolio was
        difficult to maintain and updating it with new projects was
        time-consuming. I also wanted an opportunity to improve the overall
        design and user experience. After learning React.js, I realized it would
        allow me to build the site using reusable components, making both
        development and maintenance more efficient.
        <br />
        <br />I designed the website with scalability in mind, so adding new
        projects requires minimal effort. Instead of creating new pages or
        layouts each time, I can simply add a new entry to the project's data
        structure and the website automatically generates the corresponding
        content.
      </p>
    ),
    images: [
      images.portfolio1,
      images.portfolio2,
      images.portfolio3,
      images.portfolio4,
    ],
    thumbnail: images.portfolio3,
    link: (
      <a href="https://tysty.github.io/portfolio/">Link to Portfolio Website</a>
    ),
  },
];
