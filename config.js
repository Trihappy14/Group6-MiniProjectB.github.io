// config.js (Students edit only this file)
window.SITE_CONFIG = {
  pageTitle: "Group 6 Mini Project B: Oshawa GO Railway Visualization | Student Showcase",
  homeUrl: "https://roadwayvr.com",

  hero: {
    profileImage: "assets/img/image1.jpg?v=3",

    // NEW: course code tag shown above the course project pill
    courseTag: "SMRTTECH 4SC3",

    // updated tagline text (big pill)
    tagline: "Course Project: Smart Cities and Communities",

    studentName: "Group 6: Kevin Nguyen, Tri Pham, Aaron Sohail",
    program: "B-Tech Automation Smart System",
    university: "McMaster University, Canada",
    email: "phamt39@mcmaster.ca"
  },

  disclaimer: {
    short:
      "Academic project for a university course. Educational purposes only. Not an official railway analysis, redevelopment proposal, or endorsement.",
    long:
      "This website presents a student academic project created for coursework. The 3D railway visualization, assets, train movement, and results are provided for educational purposes only. They do not represent validated railway operations, official work, endorsement, or consultation for any city, transit agency, or railway operator.",
    videoOverlaySuggestion:
      "Academic Project · Educational Use Only · Not Official Railway Work"
  },

  theme: {
    heroBg: "#5C0A2E",
    heroText: "#ffffff",
    pageBg: "#FAF7F5",
    accent: "#7A003C"
  },

  dividers: {
    dividerBg: "#F3ECE8",
    dividerText: "#ffffff"
  },

  footer: {
    footerBg: "#3D0620",
    footerText: "#F5E9EE",
    footerBorder: "#5C0A2E",

    homeLinkText: "RoadwayVR",

    templateCredit:
      "This academic showcase template was developed by RoadwayVR.",

    templateCreditLinkText:
      "Learn more at RoadwayVR.com",

    templateCreditUrl:
      "https://roadwayvr.com"
  },

  intro: {
    projectTitleLabel: "Project Title",
    projectTitle: "3D Railway Visualization of the Oshawa GO Station Study Area Using Blender and Unity",
    heroVideo: "assets/video/video.mp4",
    heroVideoPoster: "assets/img/image4.jpg",
    heroVideoAlt: "Autoplay preview of the Oshawa GO railway visualization (academic project)",
    videoCaption:
      "Autoplay preview (≈20 seconds, normal view): Oshawa GO railway environment in Unity with two freight trains and their matching wagons moving in opposite directions. Interactive 360° video: youtube.com/watch?v=hRwShJwsDp4"
  },

  caseStudy: {
    title: "Introduction",

    backgroundTitle: "Background",
    backgroundBullets: [
      "Oshawa GO Station is the eastern terminus of GO Transit's Lakeshore East line and is also served by VIA Rail.",
      "Railway proposals are usually shared through engineering drawings that are hard for non-specialists to read.",
      "3D visualization shows tracks, platforms, and terrain as they would appear in the real world.",
      "Blender and Unity can combine railway assets, terrain, and train movement into one scene."
    ],

    problemTitle: "Problem Statement",
    problemBullets: [
      "The supplied terrain and tracks lack the station, platform, and rolling stock assets needed for a full scene.",
      "Assets must match in scale and style and transfer reliably from Blender to Unity.",
      "Assets, tracks, and moving trains must fit together without overlaps or conflicts.",
      "Non-specialists need an immersive output, with honest limits, to understand the environment."
    ],

    objectivesTitle: "Project Objectives",
    objectivesBullets: [
      "Develop and prepare 13 railway assets in Blender and check their readiness for Unity.",
      "Assemble the assets on the supplied terrain and tracks and animate the train with its matching wagons.",
      "Evaluate rendering performance and produce a verified 360° video of the environment.",
      "Present the project's methods and findings through a web showcase."
    ]
  },

  overview: {
    title: "Methodology",
    steps: [
      {
        title: "Step 1: Study Area (Oshawa GO Station)",
        text: "Use the supplied terrain and track data for the Oshawa GO Station rail corridor.",
        image: "assets/img/image2.jpg"
      },
      {
        title: "Step 2: Asset Development and Preparation (Blender)",
        text: "Model 13 railway assets at real-world scale and export them as FBX files.",
        image: "assets/img/image3.jpg"
      },
      {
        title: "Step 3: Environment Assembly and Train Movement (Unity)",
        text: "Place the assets beside the tracks and animate two freight trains with MeshPathMover.",
        image: "assets/img/image4.jpg"
      },
      {
        title: "Step 4: Performance Check and 360° Output (Unity Recorder)",
        text: "Compare shadow settings and record the scene as a 360° video for YouTube.",
        image: "assets/img/image5.jpg?v=2"
      }
    ]
  },

  implementation: {
    title: "Methodology Steps (Demo Modules)",
    modules: [
      {
        title: "Module 1: Study Area (Oshawa GO Station)",
        bullets: [
          { text: "The study area is Oshawa GO Station at 915 Bloor Street West in Oshawa, Ontario." },
          { text: "The supplied terrain gives real elevations and slopes, and the track data sets the rail alignment." },
          { text: "The scene is designed for residents, commuters, and decision-makers without railway training." }
        ],
        image: "assets/img/image2.jpg"
      },
      {
        title: "Module 2: Asset Development and Preparation (Blender)",
        bullets: [
          { text: "Build 13 assets, including a CP EMD GP20C-ECO locomotive, cargo wagon, station, and platform." },
          { text: "Set each model at real-world scale with its base at Z = 0, zero rotation, and a scale of one." },
          { text: "Export each asset as an FBX file and re-export A01–A04 to fix their scale in Unity." }
        ],
        image: "assets/img/image3.jpg"
      },
      {
        title: "Module 3: Environment Assembly and Train Movement (Unity)",
        bullets: [
          { text: "Import the assets into Unity and check their materials, textures, and dimensions." },
          { text: "Place the station and platform beside the tracks, with trees, benches, lamps, and fencing around them." },
          { text: "Animate two freight trains in opposite directions with MeshPathMover (Move Speed 10, 12 wagons in total)." }
        ],
        image: "assets/img/image4.jpg"
      },
      {
        title: "Module 4: Performance Check and 360° Output (Unity Recorder)",
        bullets: [
          { text: "Compare Unity Statistics with shadows enabled and disabled as a preliminary optimization trial." },
          { text: "Record from a stationary camera with a 360 View source at 4096 × 2048 and 30 FPS as H.264 MP4." },
          { text: "Inject spherical metadata with the Spatial Media Metadata Injector and upload the video to YouTube." }
        ],
        image: "assets/img/image5.jpg?v=2"
      }
    ]
  },

  results: {
    title: "Results & Potential Improvements",
    subtitle:
      "Preliminary Unity optimization trial at the station platform: shadows enabled versus shadows disabled. Results are for educational purposes only.",

    charts: {
      left: {
        title: "Before: Shadows Enabled (Unity Statistics)",
        src: "assets/img/image6.jpg",
        alt: "Unity Game view with Statistics panel at the station platform with shadows enabled"
      },
      right: {
        title: "After: Shadows Disabled (Unity Statistics)",
        src: "assets/img/image7.jpg",
        alt: "Unity Game view with Statistics panel at the station platform with shadows disabled"
      }
    },

    discussionTitle: "Discussion",
    discussionBullets: [
      "All 13 assets were imported into Unity, and A01–A04 were re-exported to correct their scale.",
      "Two freight trains with 12 cargo wagons in total ran in opposite directions along the supplied tracks.",
      "The scene recorded about 7.0 million triangles, 11.9 million vertices, 297 batches, and 18 SetPass calls at 1469 × 882.",
      "Triangle counts stayed about the same because turning off shadows does not reduce model geometry.",
      "Screenshots were taken outside Play Mode, so FPS gains could not be confirmed; the trial should be repeated in Play Mode.",
      "The 360° video uses one fixed viewpoint and is an academic visualization, not a validated railway operating model."
    ]
  },

  team: {
    title: "Team & Acknowledgments",
    subtitle:
      "This section clarifies academic context, roles, tools, and sources. Clear attribution improves credibility and shows ethical data handling.",

    members: [
      { name: "Kevin Nguyen", role: "Assets A01–A04 (Locomotive, Cargo Wagon, Station Building, Platform) + Unity Layout and Placement + Report Management (Introduction, Literature Review, Results)" },
      { name: "Tri Pham", role: "Assets A05–A09 (Tree, Shrub, Convenience Store, Town House, Bench) + Vegetation Placement in Unity + Road Layout and Traffic Direction for the Final Video + Web Showcase" },
      { name: "Aaron Sohail", role: "Assets A10–A13 (Waste Bin, Lamp Post, Railway Fence, Warning Sign) + FBX Export and Dimension Checks + Asset Placement + 360° Video" }
    ],

    acknowledgments: [
      "Course: SMRTTECH 4SC3 Smart Cities and Communities",
      "Institution: McMaster University, W Booth School of Engineering Practice and Technology",
      "Instructor: Ahmad Mohammadi",
      "Course resources: supplied terrain, railway tracks, and MeshPathMover script",
      "Tools: Blender, Unity, Unity Recorder, Spatial Media Metadata Injector, YouTube",
      "AI tools assisted with Blender scripting, troubleshooting, and drafting; all content was reviewed by the team"
    ],

    repoLabel: "Project Repository",
    repoUrl: "https://github.com/Trihappy14/Group6-MiniProjectB.github.io"
  }
};
