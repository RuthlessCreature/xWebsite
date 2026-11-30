export const WORKSTATION_SLUG = "robotic-workstation";

const workstation = "solutions/robotic-workstation/";
const robotics = "solutions/robotic-automation/";
const sampling = "solutions/automated-sampling-lab/";
const vision = "solutions/machine-vision/";
const equipment = "solutions/custom-equipment-integration/";
const software = "solutions/industrial-software-data/";
const lab = "industries/laboratory-automation/";
const manufacturing = "industries/precision-manufacturing/";
const mining = "industries/mining-bulk-materials/";
const flexCase = "cases/flexible-robotic-workstation/";
const labCase = "cases/laboratory-robotic-automation/";
const tendCase = "cases/robot-machine-tending-inspection/";
const coalCase = "cases/automated-coal-mineral-sampling/";
const checklist = "resources/industrial-automation-project-checklist/";
const contact = "contact/";

export const WORKSTATION_PAGES = {
  en: {
    title: "Robotic Workstation",
    description: "A robotic workstation integrates the robot, gripper, fixtures, safety interlocks and controls for tending, handling, assembly, palletizing or laboratory tasks.",
    eyebrow: "ROBOTIC WORKSTATION",
    intro: "A robotic workstation is one defined work area for one production task. It combines the robot, gripper or tooling, fixtures, peripheral equipment, safety interlocks and controls. Xiaodu plans that cell around the part, the cycle time, the machines already on site and the acceptance conditions.",
    sections: [
      {
        title: "What goes into the workstation",
        body: "The robotic automation scope published on this site is cell engineering, gripper and peripheral integration, and cycle time, safety and interlocks. Those items are set for the process in front of us. They are not copied from a fixed catalog layout.",
        points: [
          "Robot, end effector and the fixtures that present the part",
          "Grippers, changeable tooling and the peripheral equipment around the cell",
          "Safety interlocks, with cycle time checked under the agreed operating conditions"
        ]
      },
      {
        title: "Tasks a workstation can take on",
        body: "The same integration approach covers the tasks already listed for robotic automation. A laboratory operation can sit in its own workstation when the work is sample handling rather than part production.",
        points: [
          "Machine tending: loading and unloading",
          "Material handling, assembly and palletizing",
          "Laboratory operations inside a defined workstation",
          "A custom cell when the process does not fit a repeated layout"
        ]
      },
      {
        title: "Mixed production and inspection in the same cell",
        body: "For low-volume, high-mix work, a flexible workstation uses changeable tooling and recipe-based programs to shorten changeovers. Where inspection belongs in the cell, robot loading, fixture changeover, vision inspection and machine-status collection can be planned together. The scenario pages are illustrations of that scope. They are not named customer projects or records of a completed installation.",
        points: [
          "Changeable tooling and recipe programs for high-mix production",
          "Vision inspection and robot guidance when the part requires them",
          "Machine-status collection alongside the handling cycle"
        ]
      },
      {
        title: "Connecting the cell to existing equipment",
        body: "A workstation usually has to work with machines, conveyors, PLCs and software that are already installed. That connection is possible when the protocol, signal list, data interface and responsibility split are written down before detailed design. A retrofit can add the robot, inspection and controls while the existing equipment stays.",
        points: [
          "PLC, I/O and communication with the current line",
          "Mechanical, electrical, controls, vision and software handled as one system",
          "Factory test, site acceptance, training and technical documents included in the delivery scope"
        ]
      }
    ],
    note: "Linked scenario pages illustrate a possible system scope. They are not specific client projects, completed deliveries, customer results or performance claims. Safety functions and any applicable standard are defined by the project stakeholders for the site. This page does not claim a certification.",
    faq: [
      { question: "What is a robotic workstation?", answer: "It is a defined cell where a robot, tooling, fixtures, peripherals, safety interlocks and controls carry out one agreed task, such as machine tending, handling, assembly, palletizing or a laboratory operation." },
      { question: "Can the workstation use machines we already have?", answer: "Yes, when the communication protocol, signal list, data interface and ownership boundary are defined early. The cell is planned around those interfaces." },
      { question: "Do the workstation pages describe finished customer projects?", answer: "No. The scenario pages show a possible scope. They are not named customers, completed installations or performance claims." },
      { question: "What should we send for a first review?", answer: "Site photos or video, drawings if you have them, the part or material, the target cycle time, the existing equipment and the main constraint. The formal scope follows that review." }
    ],
    links: [
      { label: "Robotic automation", path: robotics },
      { label: "Flexible workstation scenario", path: flexCase },
      { label: "Machine tending and inspection scenario", path: tendCase },
      { label: "Machine vision", path: vision },
      { label: "Custom equipment integration", path: equipment },
      { label: "Precision manufacturing", path: manufacturing },
      { label: "Laboratory automation", path: lab },
      { label: "Project checklist", path: checklist },
      { label: "Contact Nicole", path: contact }
    ]
  },
  "zh-cn": {
    title: "机器人工作站",
    description: "机器人工作站把机器人、夹具、外围设备、安全联锁和节拍控制放在一个单元里，用于上下料、搬运、装配、码垛或实验室操作。范围按工件、接口和验收条件确定。",
    eyebrow: "机器人工作站",
    intro: "机器人工作站是围绕一道生产任务划定的作业单元。单元里包括机器人、末端夹具或工具、工装、外围设备、安全联锁和控制。小度按工件、节拍、安全条件和现场已有设备接口设计这个单元。",
    sections: [
      {
        title: "机器人工作站里有什么",
        body: "官网已公开的机器人自动化范围是工作站设计、夹具与外围设备集成，以及节拍、安全与联锁。这三项按当前工艺确定，不套用一套固定布局。",
        points: [
          "机器人、末端执行器和用于定位工件的工装",
          "夹具、可换工具和单元周围的外围设备",
          "安全联锁，以及在约定工况下核对的节拍"
        ]
      },
      {
        title: "工作站可以承担的任务",
        body: "同一套集成方式覆盖机器人自动化页面已经列出的任务。如果工作内容是样品操作而不是零件生产，实验室工序也可以单独做成一个工作站。",
        points: [
          "机床上下料",
          "零件搬运、装配和码垛",
          "实验室操作中的工作站任务",
          "工艺对不上常用布局时的定制单元"
        ]
      },
      {
        title: "多品种生产和单元内检测",
        body: "小批量、多品种生产可以使用可换工装和按配方调用的程序，缩短换型。如果检测也在同一单元内，可以把机器人上下料、夹具更换、视觉检测和设备状态采集放在一起规划。相关场景页只说明这种范围，不是指名客户的项目，也不是已完成交付记录。",
        points: [
          "可换工装和配方程序，用于多品种生产",
          "工件需要时加入视觉检测和机器人引导",
          "搬运节拍之外采集设备状态"
        ]
      },
      {
        title: "与现场已有设备连接",
        body: "工作站通常要接上已经在用的机床、输送线、PLC 和软件。前提是在详细设计前写清通讯协议、信号表、数据接口和责任边界。改造可以在保留现有设备的同时增加机器人、检测和控制。",
        points: [
          "与现有产线的 PLC、I/O 和通讯",
          "机械、电气、控制、视觉和软件按一个系统交付",
          "出厂测试、现场验收、培训和技术资料列入交付范围"
        ]
      }
    ],
    note: "从本页链出的场景页，是根据常见工业自动化需求编写的示意范围，不是特定客户项目、已完成交付、客户结果或业绩证明。安全功能和适用标准由项目相关方按现场确定。本页不代表任何认证。",
    faq: [
      { question: "什么是机器人工作站？", answer: "它是一个划定的作业单元。机器人、工具、工装、外围设备、安全联锁和控制在约定条件下完成一项任务，例如上下料、搬运、装配、码垛或实验室操作。" },
      { question: "能否使用我们现有的设备？", answer: "可以。需要先明确通讯协议、信号表、数据接口和责任边界。工作站按这些接口来规划。" },
      { question: "工作站相关页面是已完成的客户项目吗？", answer: "不是。场景页只说明可能的系统范围，不是指名客户、已完成安装或性能证明。" },
      { question: "第一次沟通要准备什么？", answer: "现场照片或视频、已有图纸、工件或物料、目标节拍、现有设备，以及最主要的限制。正式范围在这一轮判断之后再定。" }
    ],
    links: [
      { label: "机器人自动化", path: robotics },
      { label: "柔性工作站示意场景", path: flexCase },
      { label: "上下料与在线检测示意场景", path: tendCase },
      { label: "机器视觉", path: vision },
      { label: "定制设备与产线集成", path: equipment },
      { label: "精密制造", path: manufacturing },
      { label: "实验室自动化", path: lab },
      { label: "项目需求清单", path: checklist },
      { label: "联系 Nicole", path: contact }
    ]
  },
  "zh-tw": {
    title: "機器人工作站",
    description: "機器人工作站把機器人、夾具、周邊設備、安全聯鎖和節拍控制放在一個單元裡，用於上下料、搬運、組裝、碼垛或實驗室操作。範圍依工件、介面和驗收條件確定。",
    eyebrow: "機器人工作站",
    intro: "機器人工作站是圍繞一道生產任務劃定的作業單元。單元裡包括機器人、末端夾具或工具、工裝、周邊設備、安全聯鎖和控制。小度依工件、節拍、安全條件和現場既有設備介面設計這個單元。",
    sections: [
      {
        title: "機器人工作站裡有什麼",
        body: "官網已公開的機器人自動化範圍是工作站設計、夾具與周邊設備整合，以及節拍、安全與聯鎖。這三項依目前製程確定，不套用一套固定配置。",
        points: [
          "機器人、末端執行器和用於定位工件的工裝",
          "夾具、可換工具和單元周圍的周邊設備",
          "安全聯鎖，以及在約定工況下核對的節拍"
        ]
      },
      {
        title: "工作站可以承擔的任務",
        body: "同一套整合方式涵蓋機器人自動化頁面已經列出的任務。如果工作內容是樣品操作而不是零件生產，實驗室工序也可以單獨做成一個工作站。",
        points: [
          "機床上下料",
          "零件搬運、組裝和碼垛",
          "實驗室操作中的工作站任務",
          "製程對不上常用配置時的客製單元"
        ]
      },
      {
        title: "多品種生產和單元內檢測",
        body: "小批量、多品種生產可以使用可換工裝和按配方呼叫的程式，縮短換型。如果檢測也在同一單元內，可以把機器人上下料、夾具更換、視覺檢測和設備狀態採集放在一起規劃。相關情境頁只說明這種範圍，不是指名客戶的專案，也不是已完成交付紀錄。",
        points: [
          "可換工裝和配方程式，用於多品種生產",
          "工件需要時加入視覺檢測和機器人引導",
          "搬運節拍之外採集設備狀態"
        ]
      },
      {
        title: "與現場既有設備連接",
        body: "工作站通常要接上已經在用的機台、輸送線、PLC 和軟體。前提是在詳細設計前寫清通訊協定、信號表、資料介面和責任邊界。改造可以在保留既有設備的同時增加機器人、檢測和控制。",
        points: [
          "與現有產線的 PLC、I/O 和通訊",
          "機械、電氣、控制、視覺和軟體按一個系統交付",
          "出廠測試、現場驗收、培訓和技術資料列入交付範圍"
        ]
      }
    ],
    note: "從本頁連出的情境頁，是根據常見工業自動化需求撰寫的示意範圍，不是特定客戶專案、已完成交付、客戶成果或業績證明。安全功能和適用標準由專案相關方依現場確定。本頁不代表任何認證。",
    faq: [
      { question: "什麼是機器人工作站？", answer: "它是一個劃定的作業單元。機器人、工具、工裝、周邊設備、安全聯鎖和控制在約定條件下完成一項任務，例如上下料、搬運、組裝、碼垛或實驗室操作。" },
      { question: "能否使用我們現有的設備？", answer: "可以。需要先明確通訊協定、信號表、資料介面和責任邊界。工作站依這些介面來規劃。" },
      { question: "工作站相關頁面是已完成的客戶專案嗎？", answer: "不是。情境頁只說明可能的系統範圍，不是指名客戶、已完成安裝或性能證明。" },
      { question: "第一次溝通要準備什麼？", answer: "現場照片或影片、既有圖紙、工件或物料、目標節拍、既有設備，以及最主要的限制。正式範圍在這一輪判斷之後再定。" }
    ],
    links: [
      { label: "機器人自動化", path: robotics },
      { label: "柔性工作站示意情境", path: flexCase },
      { label: "上下料與線上檢測示意情境", path: tendCase },
      { label: "機器視覺", path: vision },
      { label: "客製設備與產線整合", path: equipment },
      { label: "精密製造", path: manufacturing },
      { label: "實驗室自動化", path: lab },
      { label: "聯絡 Nicole", path: contact }
    ]
  },
  ja: {
    title: "ロボットワークステーション",
    description: "ロボットワークステーションは、ロボット、ハンド、治具、周辺設備、安全インターロック、タクト制御を一つのセルにまとめ、供給・排出、搬送、組立、パレタイジング、ラボ作業に使います。",
    eyebrow: "ロボットワークステーション",
    intro: "ロボットワークステーションは、一つの生産作業のために区切った作業セルです。ロボット、ハンドまたはツール、治具、周辺設備、安全インターロック、制御をまとめます。小度はワーク、タクト、安全条件、既設設備の接続に合わせてこのセルを設計します。サイト内の「ロボットセル」と同じ範囲を指します。",
    sections: [
      {
        title: "ワークステーションに含めるもの",
        body: "公開しているロボット自動化の範囲は、セル設計、ハンドと周辺設備の統合、タクト・安全・インターロックです。この三点は対象工程に合わせて決めます。決まったカタログ配置をそのまま使いません。",
        points: [
          "ロボット、エンドエフェクタ、ワークを位置決めする治具",
          "ハンド、交換ツール、セル周りの周辺設備",
          "安全インターロックと、合意した稼働条件で確認するタクト"
        ]
      },
      {
        title: "ワークステーションが担う作業",
        body: "同じ統合の考え方で、ロボット自動化のページに記載した作業を扱います。部品加工ではなく試料を扱う場合は、ラボ作業を独立したワークステーションにすることもできます。",
        points: [
          "工作機械への供給と排出",
          "部品搬送、組立、パレタイジング",
          "ラボ工程のワークステーション作業",
          "標準的な配置に合わない工程向けの専用セル"
        ]
      },
      {
        title: "多品種生産とセル内検査",
        body: "少量多品種では、交換治具とレシピで呼び出すプログラムにより段取り替えを短くします。検査も同じセルで行う場合は、ロボットによる投入、治具交換、画像検査、設備状態の収集をまとめて計画します。シナリオページはこの範囲の例です。特定顧客の案件や完了した納入記録ではありません。",
        points: [
          "多品種向けの交換治具とレシピプログラム",
          "ワークに応じた画像検査とロボットガイダンス",
          "搬送タクトとあわせた設備状態の収集"
        ]
      },
      {
        title: "既設設備との接続",
        body: "ワークステーションは、既設の機械、コンベヤ、PLC、ソフトウェアと接続することがほとんどです。詳細設計の前に通信プロトコル、信号表、データインターフェース、責任分界を決めます。既設設備を残したまま、ロボット、検査、制御を追加する改造も対象です。",
        points: [
          "既設ラインの PLC、I/O、通信",
          "機械、電気、制御、画像、ソフトウェアを一つのシステムとして納入",
          "出荷前試験、現地検収、教育、技術資料を納入範囲に含める"
        ]
      }
    ],
    note: "このページからリンクするシナリオは、一般的な産業オートメーション要件に基づく範囲の例です。特定の顧客案件、完了した納入、顧客成果、性能実績ではありません。安全機能と適用規格は、現場に応じてプロジェクト関係者が定めます。本ページは認証を示すものではありません。",
    faq: [
      { question: "ロボットワークステーションとは何ですか？", answer: "合意した一つの作業を行うセルです。ロボット、ツール、治具、周辺設備、安全インターロック、制御で、供給・排出、搬送、組立、パレタイジング、ラボ作業などを行います。" },
      { question: "既設の機械を使えますか？", answer: "使えます。通信プロトコル、信号表、データインターフェース、責任分界を先に明確にします。セルはその接続条件に合わせて計画します。" },
      { question: "ワークステーションのページは完了した顧客案件ですか？", answer: "いいえ。シナリオページは可能なシステム範囲の例であり、顧客名、完了した設置、性能実績を示すものではありません。" },
      { question: "最初の相談には何を用意すればよいですか？", answer: "現場写真または動画、図面、ワークまたは材料、目標タクト、既設設備、主な制約です。正式な範囲はその確認の後に決めます。" }
    ],
    links: [
      { label: "ロボット自動化", path: robotics },
      { label: "フレキシブルワークステーションの例", path: flexCase },
      { label: "供給・排出とインライン検査の例", path: tendCase },
      { label: "マシンビジョン", path: vision },
      { label: "専用設備・ライン統合", path: equipment },
      { label: "精密製造", path: manufacturing },
      { label: "ラボ自動化", path: lab },
      { label: "Nicole に連絡", path: contact }
    ]
  },
  es: {
    title: "Célula robotizada",
    description: "Célula robotizada con robot, pinza, utillaje, enclavamientos y control para carga de máquinas, manipulación, montaje, paletizado o laboratorio.",
    eyebrow: "CÉLULA ROBOTIZADA",
    intro: "Una célula robotizada es un puesto de trabajo definido para una tarea de producción. Reúne el robot, la pinza o herramienta, los utillajes, los periféricos, los enclavamientos de seguridad y el control. Xiaodu diseña esa célula según la pieza, el tiempo de ciclo, las máquinas que ya están en planta y las condiciones de aceptación. En otras páginas del sitio, el mismo alcance aparece como celda o estación robótica.",
    sections: [
      {
        title: "Qué incluye una célula robotizada",
        body: "El alcance de automatización robótica publicado en este sitio cubre la ingeniería de la célula, la integración de pinzas y periféricos, y el ciclo, la seguridad y los interbloqueos. Esos tres puntos se acuerdan para el proceso real. No se copia una distribución fija de catálogo.",
        points: [
          "Robot, herramienta de extremo y utillajes que presentan la pieza",
          "Pinzas, utillaje intercambiable y equipos periféricos de la célula",
          "Enclavamientos de seguridad y un tiempo de ciclo comprobado en las condiciones acordadas"
        ]
      },
      {
        title: "Tareas que cubre la célula robotizada",
        body: "La misma integración sirve para las tareas ya descritas en automatización robótica. Una operación de laboratorio puede ocupar su propia célula cuando el trabajo es manipular muestras y no piezas de producción.",
        points: [
          "Carga y descarga de máquinas",
          "Manipulación, ensamblaje y paletizado",
          "Operaciones de laboratorio en un puesto definido",
          "Una célula a medida cuando el proceso no encaja en una distribución repetida"
        ]
      },
      {
        title: "Producción variada e inspección en la misma célula",
        body: "Para lotes pequeños y mucha variedad, una célula robotizada flexible usa utillajes intercambiables y programas por receta para acortar los cambios. Si la inspección va en la misma célula, se pueden planificar juntos la carga, el cambio de utillaje, la visión y la recogida del estado de máquina. Las páginas de escenario ilustran ese alcance. No son proyectos de un cliente identificado ni instalaciones terminadas.",
        points: [
          "Utillaje intercambiable y programas por receta",
          "Inspección visual y guiado del robot cuando la pieza lo requiere",
          "Recogida del estado de máquina junto con el ciclo de manipulación"
        ]
      },
      {
        title: "Conexión con las máquinas que ya tiene",
        body: "Una célula robotizada casi siempre tiene que trabajar con máquinas, transportadores, PLC y software ya instalados. Eso es viable cuando el protocolo, la lista de señales, la interfaz de datos y el reparto de responsabilidades quedan escritos antes del diseño de detalle. Una modernización puede añadir el robot, la inspección y el control sin retirar el equipo existente.",
        points: [
          "PLC, I/O y comunicación con la línea actual",
          "Mecánica, electricidad, control, visión y software como un solo sistema",
          "Prueba en fábrica, aceptación en planta, formación y documentación técnica dentro del alcance de entrega"
        ]
      }
    ],
    note: "Las páginas de escenario enlazadas ilustran un alcance posible. No son proyectos de un cliente concreto, entregas terminadas, resultados de clientes ni claims de rendimiento. Las funciones de seguridad y la norma aplicable las definen las partes del proyecto para esa planta. Esta página no afirma ninguna certificación.",
    faq: [
      { question: "¿Qué es una célula robotizada?", answer: "Es una célula definida en la que un robot, el utillaje, los periféricos, los enclavamientos de seguridad y el control realizan una tarea acordada: carga de máquinas, manipulación, montaje, paletizado o una operación de laboratorio." },
      { question: "¿La célula robotizada puede usar nuestras máquinas actuales?", answer: "Sí, si el protocolo de comunicación, la lista de señales, la interfaz de datos y el límite de responsabilidad se definen al principio. La célula se planifica alrededor de esas interfaces." },
      { question: "¿Las páginas de células describen proyectos de clientes ya terminados?", answer: "No. Los escenarios muestran un alcance posible. No son clientes identificados, instalaciones terminadas ni resultados de rendimiento." },
      { question: "¿Qué conviene enviar para una primera revisión?", answer: "Fotos o vídeo de planta, planos si existen, la pieza o el material, el tiempo de ciclo objetivo, los equipos actuales y la restricción principal. El alcance formal viene después de esa revisión." }
    ],
    links: [
      { label: "Automatización robótica", path: robotics },
      { label: "Escenario de estación flexible", path: flexCase },
      { label: "Escenario de carga e inspección", path: tendCase },
      { label: "Visión artificial", path: vision },
      { label: "Integración de equipos", path: equipment },
      { label: "Manufactura de precisión", path: manufacturing },
      { label: "Automatización de laboratorio", path: lab },
      { label: "Contactar con Nicole", path: contact }
    ]
  },
  pt: {
    title: "Célula robotizada industrial",
    description: "Célula robotizada com robô, garra, dispositivos, intertravamentos e controle para carga, movimentação, montagem, paletização ou laboratório.",
    eyebrow: "CÉLULA ROBOTIZADA",
    intro: "Uma célula robotizada é um posto definido para uma tarefa de produção. Reúne o robô, a garra ou ferramenta, os dispositivos, os periféricos, os intertravamentos de segurança e o controle. A Xiaodu projeta essa célula conforme a peça, o tempo de ciclo, as máquinas já instaladas e as condições de aceitação.",
    sections: [
      {
        title: "O que entra na célula robotizada",
        body: "O escopo de automação robótica publicado neste site cobre a engenharia da célula, a integração de garras e periféricos, e o ciclo, a segurança e os intertravamentos. Esses três itens são definidos para o processo real, e não copiados de um layout fixo de catálogo.",
        points: [
          "Robô, ferramenta de extremidade e dispositivos que apresentam a peça",
          "Garras, ferramental intercambiável e equipamentos periféricos da célula",
          "Intertravamentos de segurança e ciclo conferido nas condições acordadas"
        ]
      },
      {
        title: "Tarefas que a célula robotizada cobre",
        body: "A mesma integração atende às tarefas já descritas na automação robótica. Uma operação de laboratório pode ocupar a própria célula quando o trabalho é manipular amostras, e não peças de produção.",
        points: [
          "Carga e descarga de máquinas",
          "Movimentação, montagem e paletização",
          "Operações de laboratório em um posto definido",
          "Uma célula sob medida quando o processo não cabe em um layout repetido"
        ]
      },
      {
        title: "Produção variada e inspeção na mesma célula",
        body: "Para lotes pequenos e alta variedade, uma célula robotizada flexível usa dispositivos intercambiáveis e programas por receita para encurtar as trocas. Se a inspeção fica na mesma célula, a carga, a troca de dispositivo, a visão e a coleta do estado da máquina podem ser planejadas juntas. As páginas de cenário ilustram esse escopo. Não são projetos de um cliente identificado nem instalações concluídas.",
        points: [
          "Dispositivos intercambiáveis e programas por receita",
          "Inspeção visual e orientação do robô quando a peça exige",
          "Coleta do estado da máquina junto com o ciclo de movimentação"
        ]
      },
      {
        title: "Ligação com as máquinas que você já tem",
        body: "Uma célula robotizada quase sempre precisa trabalhar com máquinas, transportadores, CLPs e software já instalados. Isso é viável quando o protocolo, a lista de sinais, a interface de dados e a divisão de responsabilidades ficam escritos antes do projeto detalhado. Um retrofit pode acrescentar o robô, a inspeção e o controle sem retirar o equipamento existente.",
        points: [
          "CLP, I/O e comunicação com a linha atual",
          "Mecânica, elétrica, controle, visão e software como um único sistema",
          "Teste de fábrica, aceitação em campo, treinamento e documentação técnica no escopo de entrega"
        ]
      }
    ],
    note: "As páginas de cenário ligadas aqui ilustram um escopo possível. Não são projetos de um cliente específico, entregas concluídas, resultados de clientes ou alegações de desempenho. As funções de segurança e a norma aplicável são definidas pelas partes do projeto para aquela planta. Esta página não afirma nenhuma certificação.",
    faq: [
      { question: "O que é uma célula robotizada?", answer: "É uma célula definida em que um robô, o ferramental, os periféricos, os intertravamentos de segurança e o controle executam uma tarefa acordada: carga de máquinas, movimentação, montagem, paletização ou uma operação de laboratório." },
      { question: "A célula robotizada pode usar as máquinas que já temos?", answer: "Sim, se o protocolo de comunicação, a lista de sinais, a interface de dados e o limite de responsabilidade forem definidos no início. A célula é planejada em torno dessas interfaces." },
      { question: "As páginas de célula descrevem projetos de clientes já concluídos?", answer: "Não. Os cenários mostram um escopo possível. Não são clientes identificados, instalações concluídas nem resultados de desempenho." },
      { question: "O que enviar para uma primeira análise?", answer: "Fotos ou vídeo da planta, desenhos se existirem, a peça ou o material, o ciclo alvo, os equipamentos atuais e a principal restrição. O escopo formal vem depois dessa análise." }
    ],
    links: [
      { label: "Automação robótica", path: robotics },
      { label: "Cenário de estação flexível", path: flexCase },
      { label: "Cenário de carga e inspeção", path: tendCase },
      { label: "Visão computacional", path: vision },
      { label: "Integração de equipamentos", path: equipment },
      { label: "Manufatura de precisão", path: manufacturing },
      { label: "Automação de laboratório", path: lab },
      { label: "Falar com Nicole", path: contact }
    ]
  },
  ru: {
    title: "Роботизированная рабочая станция",
    description: "Роботизированная рабочая станция: робот, захват, оснастка, блокировки и управление для загрузки, сборки, паллетирования или лаборатории.",
    eyebrow: "РАБОЧАЯ СТАНЦИЯ",
    intro: "Роботизированная рабочая станция — это ограниченная зона под одну производственную задачу. В неё входят робот, захват или инструмент, оснастка, периферия, блокировки безопасности и управление. Xiaodu проектирует эту ячейку под деталь, такт, уже установленные машины и условия приёмки. На других страницах сайта тот же объём назван роботизированной ячейкой.",
    sections: [
      {
        title: "Из чего состоит рабочая станция",
        body: "Опубликованный объём роботизации — это проектирование ячейки, интеграция захватов и периферии, а также такт, безопасность и блокировки. Эти три пункта задаются под конкретный процесс, а не копируются из фиксированной компоновки.",
        points: [
          "Робот, рабочий орган и оснастка, которая подаёт деталь",
          "Захваты, сменная оснастка и периферийное оборудование ячейки",
          "Блокировки безопасности и такт, проверяемый в согласованных условиях"
        ]
      },
      {
        title: "Какие задачи берёт станция",
        body: "Та же интеграция закрывает задачи, уже перечисленные в разделе роботизации. Лабораторная операция может занять отдельную станцию, если работа состоит в обращении с пробами, а не с деталями.",
        points: [
          "Загрузка и выгрузка станков",
          "Перемещение, сборка и паллетирование",
          "Лабораторные операции на отдельном посту",
          "Специальная ячейка, если процесс не укладывается в типовую компоновку"
        ]
      },
      {
        title: "Смешанное производство и контроль в одной ячейке",
        body: "Для малых партий и большой номенклатуры гибкая станция использует сменную оснастку и программы по рецептам, чтобы сократить переналадку. Если контроль нужен в той же ячейке, загрузку, смену оснастки, машинное зрение и сбор состояния оборудования планируют вместе. Страницы сценариев показывают такой объём. Это не проекты названного заказчика и не завершённые поставки.",
        points: [
          "Сменная оснастка и программы по рецептам",
          "Визуальный контроль и наведение робота, если этого требует деталь",
          "Сбор состояния оборудования вместе с циклом перемещения"
        ]
      },
      {
        title: "Подключение к уже установленному оборудованию",
        body: "Станция почти всегда должна работать с уже установленными машинами, конвейерами, ПЛК и программным обеспечением. Это возможно, когда протокол, перечень сигналов, интерфейс данных и граница ответственности записаны до детального проектирования. Модернизация может добавить робота, контроль и управление, не убирая существующее оборудование.",
        points: [
          "ПЛК, I/O и связь с действующей линией",
          "Механика, электрика, управление, зрение и ПО как одна система",
          "Заводские испытания, приёмка на площадке, обучение и техническая документация в объёме поставки"
        ]
      }
    ],
    note: "Связанные страницы сценариев иллюстрируют возможный объём системы. Это не проекты конкретного заказчика, не завершённые поставки, не результаты клиентов и не заявления о производительности. Функции безопасности и применимый стандарт определяют участники проекта для данной площадки. Эта страница не заявляет о сертификации.",
    faq: [
      { question: "Что такое роботизированная рабочая станция?", answer: "Это ячейка, в которой робот, оснастка, периферия, блокировки безопасности и управление выполняют одну согласованную задачу: загрузку, перемещение, сборку, паллетирование или лабораторную операцию." },
      { question: "Можно ли использовать уже установленные машины?", answer: "Да, если заранее определены протокол связи, перечень сигналов, интерфейс данных и граница ответственности. Станцию планируют вокруг этих интерфейсов." },
      { question: "Страницы станций описывают завершённые проекты заказчиков?", answer: "Нет. Сценарии показывают возможный объём. Это не названные заказчики, не завершённые установки и не показатели производительности." },
      { question: "Что прислать для первичной оценки?", answer: "Фото или видео площадки, чертежи, если они есть, деталь или материал, целевой такт, существующее оборудование и главное ограничение. Формальный объём определяют после этой оценки." }
    ],
    links: [
      { label: "Роботизация", path: robotics },
      { label: "Сценарий гибкой станции", path: flexCase },
      { label: "Сценарий загрузки и контроля", path: tendCase },
      { label: "Машинное зрение", path: vision },
      { label: "Интеграция оборудования", path: equipment },
      { label: "Точное производство", path: manufacturing },
      { label: "Лабораторная автоматизация", path: lab },
      { label: "Связаться с Nicole", path: contact }
    ]
  }
};

export const LABORATORY_PAGES = {
  en: {
    description: "Laboratory automation for sample transport, preparation, instrument loading and traceable records, including coal, ore and bulk-material sampling.",
    intro: "Laboratory automation on this site means two connected kinds of work: sampling and preparation for coal, ore and bulk materials, and robotic handling inside the laboratory. The robotic work covers sample transport, workstation tasks, instrument loading and result recording. The exact boundary depends on the material, the instruments and the records the plant needs to keep.",
    sections: [
      {
        title: "What laboratory automation covers here",
        body: "The published scope is industrial sampling and laboratory operations. It connects sampling, preparation, transfer, testing and traceability. It does not describe clinical diagnostics, pharmaceutical manufacturing or a laboratory certification.",
        points: [
          "Sampling and preparation for coal, ore and bulk materials",
          "Sample identity from the sampling point through later handling",
          "Robotic transport, workstation tasks and instrument loading",
          "Result recording tied to the sample and the test step"
        ]
      },
      {
        title: "Sampling, preparation and sample identity",
        body: "For a continuous material flow, the sampling line and the laboratory have to hand the same sample identity from one step to the next. The published sampling scope includes preparation modules, movement tracking, and the crushing, dividing, sealing and transfer steps used to make a sample ready for testing.",
        points: [
          "Sampling and preparation modules",
          "Crushing, dividing, sealing and transfer",
          "Sample identity and movement tracking",
          "A defined handoff between the line and the laboratory"
        ]
      },
      {
        title: "A robotic workstation inside the laboratory",
        body: "Repetitive laboratory handling can sit in a robotic workstation: move the sample, run the workstation task, load the instrument and record the result. Instrument loading only works when the interface to that instrument is defined. The laboratory scenario page shows this scope as an illustration, not as a completed customer installation.",
        points: [
          "Sample transport between benches or instruments",
          "Workstation tasks and instrument loading",
          "Result recording for the agreed test steps",
          "Safety interlocks and exception handling written into the scope"
        ]
      },
      {
        title: "Records, interfaces and acceptance",
        body: "Traceability is part of the work. Sample identity, movement and test-process data need a place to land, which is the industrial software and data scope when the project includes it. Before detailed design, the protocol, signal list, abnormal conditions and acceptance evidence should be written down. Factory and site tests then follow that written scope.",
        points: [
          "Instrument and test-process integration",
          "Quality and batch records when the data platform is in scope",
          "Acceptance based on agreed samples, steps and records",
          "Training and technical documents at handover"
        ]
      }
    ],
    note: "Scenario pages linked from here illustrate a possible scope. They are not named customer projects, completed deliveries or performance claims. This page does not claim a laboratory accreditation or a regulated-industry certification.",
    faq: [
      { question: "What laboratory automation does Xiaodu describe?", answer: "Sampling and preparation for coal, ore and bulk materials, plus robotic sample transport, workstation tasks, instrument loading and result recording. The project scope depends on the process and the interfaces." },
      { question: "Does this cover clinical or pharmaceutical laboratories?", answer: "The published pages describe industrial sampling and laboratory operations for materials such as coal, ore and bulk solids, together with robotic handling and records. They do not describe clinical diagnostics, pharmaceutical production or a regulated laboratory certification." },
      { question: "Can a robot load laboratory instruments?", answer: "Instrument loading is part of the published laboratory scope, together with sample transport and result recording. The interface to the specific instrument has to be defined in the project." },
      { question: "Are the laboratory scenario pages completed installations?", answer: "No. They illustrate a possible system scope. They are not evidence of a named customer or a finished installation." }
    ],
    links: [
      { label: "Automated sampling and laboratory automation", path: sampling },
      { label: "Robotic workstation", path: workstation },
      { label: "Laboratory robotic scenario", path: labCase },
      { label: "Coal and mineral sampling scenario", path: coalCase },
      { label: "Industrial software and data", path: software },
      { label: "Robotic automation", path: robotics },
      { label: "Project checklist", path: checklist },
      { label: "Contact Nicole", path: contact }
    ]
  },
  "zh-cn": {
    description: "实验室自动化覆盖样品转运、制样、仪器上料和可追溯记录，包括煤炭、矿石和大宗物料的取样制样。具体范围按项目的工艺和接口确定。",
    intro: "本站所说的实验室自动化，是两类衔接在一起的工作：煤炭、矿石和大宗物料的取样与制样，以及实验室内的机器人操作。机器人操作包括样品转运、工作站任务、仪器上料和结果记录。边界取决于物料、仪器，以及现场需要保留的记录。",
    sections: [
      {
        title: "实验室自动化在这里指什么",
        body: "已公开的范围是工业取样和实验室操作，把取样、制样、转运、检测和追溯串起来。这里不描述临床诊断、制药生产，也不代表实验室资质或认证。",
        points: [
          "煤炭、矿石和大宗物料的取样与制样",
          "样品从取样点到后续流转的身份",
          "机器人转运、工作站任务和仪器上料",
          "与样品和检测步骤对应的结果记录"
        ]
      },
      {
        title: "取样、制样和样品身份",
        body: "物料连续流动时，取样线和实验室必须把同一样品的身份交接到下一步。已公开的取制样范围包括制样单元、流转跟踪，以及为检测准备样品时的破碎、缩分、封装和转运。",
        points: [
          "取样与制样单元",
          "破碎、缩分、封装和转运",
          "样品身份与流转跟踪",
          "产线与实验室之间明确的交接"
        ]
      },
      {
        title: "实验室里的机器人工作站",
        body: "重复的实验室操作可以放进一个机器人工作站：转运样品、完成工作站任务、给仪器上料，并记录结果。仪器上料能否实现，取决于该仪器的接口是否已经明确。实验室场景页只说明这一范围，不是已完成的客户安装。",
        points: [
          "样品在工位或仪器之间的转运",
          "工作站任务和仪器上料",
          "约定检测步骤的结果记录",
          "写入范围的安全联锁和异常处理"
        ]
      },
      {
        title: "记录、接口和验收",
        body: "追溯是这项工作的一部分。样品身份、流转和检测过程数据需要有落点；如果项目包含数据平台，就归入工业软件与数据的范围。详细设计前应写清协议、信号表、异常工况和验收证据。出厂和现场测试按这份书面范围执行。",
        points: [
          "仪器与检测流程集成",
          "项目包含数据平台时的质量与批次记录",
          "按约定样品、步骤和记录进行验收",
          "交付时的培训和技术资料"
        ]
      }
    ],
    note: "本页链出的场景页只说明可能的系统范围，不是指名客户项目、已完成交付或业绩证明。本页不代表实验室认可资质或管制行业认证。",
    faq: [
      { question: "小度所说的实验室自动化包括什么？", answer: "煤炭、矿石和大宗物料的取样与制样，以及样品转运、工作站任务、仪器上料和结果记录。项目范围取决于工艺和接口。" },
      { question: "是否包括临床或制药实验室？", answer: "已公开页面描述的是煤炭、矿石、大宗物料等工业取样和实验室操作，以及机器人操作和记录。不描述临床诊断、制药生产或受管制实验室认证。" },
      { question: "机器人能给实验室仪器上料吗？", answer: "仪器上料属于已公开的实验室范围，和样品转运、结果记录放在一起。具体仪器的接口需要在项目里确定。" },
      { question: "实验室场景页是已完成的安装吗？", answer: "不是。它们说明可能的系统范围，不能当作指名客户或已完成安装的证明。" }
    ],
    links: [
      { label: "自动取制样与实验室自动化", path: sampling },
      { label: "机器人工作站", path: workstation },
      { label: "实验室机器人示意场景", path: labCase },
      { label: "煤炭与矿物取制样示意场景", path: coalCase },
      { label: "工业软件与数据", path: software },
      { label: "机器人自动化", path: robotics },
      { label: "项目需求清单", path: checklist },
      { label: "联系 Nicole", path: contact }
    ]
  },
  "zh-tw": {
    description: "實驗室自動化涵蓋樣品轉運、製樣、儀器上料和可追溯紀錄，包括煤炭、礦石和大宗物料的取樣製樣。具體範圍依專案的製程和介面確定。",
    intro: "本站所說的實驗室自動化，是兩類銜接在一起的工作：煤炭、礦石和大宗物料的取樣與製樣，以及實驗室內的機器人操作。機器人操作包括樣品轉運、工作站任務、儀器上料和結果紀錄。邊界取決於物料、儀器，以及現場需要保留的紀錄。",
    sections: [
      {
        title: "實驗室自動化在這裡指什麼",
        body: "已公開的範圍是工業取樣和實驗室操作，把取樣、製樣、轉運、檢測和追溯串起來。這裡不描述臨床診斷、製藥生產，也不代表實驗室資質或認證。",
        points: [
          "煤炭、礦石和大宗物料的取樣與製樣",
          "樣品從取樣點到後續流轉的身份",
          "機器人轉運、工作站任務和儀器上料",
          "與樣品和檢測步驟對應的結果紀錄"
        ]
      },
      {
        title: "取樣、製樣和樣品身份",
        body: "物料連續流動時，取樣線和實驗室必須把同一樣品的身份交接到下一步。已公開的取製樣範圍包括製樣單元、流轉追蹤，以及為檢測準備樣品時的破碎、縮分、封裝和轉運。",
        points: [
          "取樣與製樣單元",
          "破碎、縮分、封裝和轉運",
          "樣品身份與流轉追蹤",
          "產線與實驗室之間明確的交接"
        ]
      },
      {
        title: "實驗室裡的機器人工作站",
        body: "重複的實驗室操作可以放進一個機器人工作站：轉運樣品、完成工作站任務、給儀器上料，並紀錄結果。儀器上料能否實現，取決於該儀器的介面是否已經明確。實驗室情境頁只說明這一範圍，不是已完成的客戶安裝。",
        points: [
          "樣品在工位或儀器之間的轉運",
          "工作站任務和儀器上料",
          "約定檢測步驟的結果紀錄",
          "寫入範圍的安全聯鎖和異常處理"
        ]
      },
      {
        title: "紀錄、介面和驗收",
        body: "追溯是這項工作的一部分。樣品身份、流轉和檢測過程資料需要有落點；如果專案包含資料平台，就歸入工業軟體與資料的範圍。詳細設計前應寫清協定、信號表、異常工況和驗收證據。出廠和現場測試依這份書面範圍執行。",
        points: [
          "儀器與檢測流程整合",
          "專案包含資料平台時的品質與批次紀錄",
          "依約定樣品、步驟和紀錄進行驗收",
          "交付時的培訓和技術資料"
        ]
      }
    ],
    note: "本頁連出的情境頁只說明可能的系統範圍，不是指名客戶專案、已完成交付或業績證明。本頁不代表實驗室認可資質或管制產業認證。",
    faq: [
      { question: "小度所說的實驗室自動化包括什麼？", answer: "煤炭、礦石和大宗物料的取樣與製樣，以及樣品轉運、工作站任務、儀器上料和結果紀錄。專案範圍取決於製程和介面。" },
      { question: "是否包括臨床或製藥實驗室？", answer: "已公開頁面描述的是煤炭、礦石、大宗物料等工業取樣和實驗室操作，以及機器人操作和紀錄。不描述臨床診斷、製藥生產或受管制實驗室認證。" },
      { question: "機器人能給實驗室儀器上料嗎？", answer: "儀器上料屬於已公開的實驗室範圍，和樣品轉運、結果紀錄放在一起。具體儀器的介面需要在專案裡確定。" },
      { question: "實驗室情境頁是已完成的安裝嗎？", answer: "不是。它們說明可能的系統範圍，不能當作指名客戶或已完成安裝的證明。" }
    ],
    links: [
      { label: "自動取製樣與實驗室自動化", path: sampling },
      { label: "機器人工作站", path: workstation },
      { label: "實驗室機器人示意情境", path: labCase },
      { label: "煤炭與礦物取製樣示意情境", path: coalCase },
      { label: "工業軟體與資料", path: software },
      { label: "機器人自動化", path: robotics },
      { label: "聯絡 Nicole", path: contact }
    ]
  },
  ja: {
    description: "ラボ自動化は、試料搬送、試料調製、装置への投入、追跡できる記録を対象にします。石炭、鉱石、バルク材のサンプリングを含み、範囲は案件ごとに定めます。",
    intro: "このサイトのラボ自動化は、つながった二つの作業です。石炭、鉱石、バルク材のサンプリングと試料調製、そしてラボ内のロボット作業です。ロボット作業は試料搬送、ワークステーション作業、装置への投入、結果記録です。境界は材料、装置、現場が残す記録によって決まります。",
    sections: [
      {
        title: "ここでいうラボ自動化",
        body: "公開している範囲は、産業用のサンプリングとラボ工程です。採取、調製、搬送、試験、追跡をつなぎます。臨床検査、医薬品製造、ラボ認定を述べるものではありません。",
        points: [
          "石炭、鉱石、バルク材の採取と試料調製",
          "採取点から後工程までの試料識別",
          "ロボットによる搬送、ワークステーション作業、装置投入",
          "試料と試験工程に対応する結果記録"
        ]
      },
      {
        title: "採取、調製、試料の識別",
        body: "材料が連続して流れる場合、サンプリングラインとラボは同じ試料識別を次の工程へ渡す必要があります。公開している範囲には調製ユニット、移動の追跡、試験前の破砕、縮分、封入、搬送が含まれます。",
        points: [
          "採取と試料調製のユニット",
          "破砕、縮分、封入、搬送",
          "試料識別と移動の追跡",
          "ラインとラボの間の明確な引き渡し"
        ]
      },
      {
        title: "ラボ内のロボットワークステーション",
        body: "繰り返すラボ作業はロボットワークステーションにまとめられます。試料を運び、作業を行い、装置へ投入し、結果を記録します。装置投入は、その装置との接続が定義されていることが条件です。ラボのシナリオページはこの範囲の例であり、完了した顧客設置ではありません。",
        points: [
          "作業台や装置の間の試料搬送",
          "ワークステーション作業と装置投入",
          "合意した試験工程の結果記録",
          "範囲に含める安全インターロックと異常処理"
        ]
      },
      {
        title: "記録、接続、検収",
        body: "追跡はこの作業の一部です。試料識別、移動、試験データの記録先が必要で、データ基盤を含む案件では産業ソフトウェアの範囲に入ります。詳細設計の前に、プロトコル、信号表、異常条件、検収証拠を文書にします。出荷前試験と現地試験はその文書に従います。",
        points: [
          "計測装置と試験工程の統合",
          "データ基盤を含む場合の品質・ロット記録",
          "合意した試料、手順、記録に基づく検収",
          "引き渡し時の教育と技術資料"
        ]
      }
    ],
    note: "このページからリンクするシナリオは可能な範囲の例です。特定顧客の案件、完了した納入、性能実績ではありません。ラボ認定や規制産業の認証を示すものでもありません。",
    faq: [
      { question: "小度が説明するラボ自動化には何が含まれますか？", answer: "石炭、鉱石、バルク材の採取と試料調製、ならびに試料搬送、ワークステーション作業、装置投入、結果記録です。範囲は工程と接続条件で決まります。" },
      { question: "臨床検査や製薬ラボも含みますか？", answer: "公開ページが説明するのは、石炭、鉱石、バルク材などの産業用サンプリングとラボ工程、ロボット作業、記録です。臨床検査、医薬品製造、規制ラボの認証は含みません。" },
      { question: "ロボットはラボ装置へ試料を投入できますか？", answer: "装置投入は、試料搬送と結果記録とともに公開範囲に含まれます。対象装置との接続は案件の中で定義します。" },
      { question: "ラボのシナリオページは完了した設置ですか？", answer: "いいえ。可能なシステム範囲の例であり、特定顧客や完了した設置の証拠ではありません。" }
    ],
    links: [
      { label: "自動サンプリングとラボ自動化", path: sampling },
      { label: "ロボットワークステーション", path: workstation },
      { label: "ラボ向けロボットの例", path: labCase },
      { label: "石炭・鉱物サンプリングの例", path: coalCase },
      { label: "産業ソフトウェアとデータ", path: software },
      { label: "ロボット自動化", path: robotics },
      { label: "Nicole に連絡", path: contact }
    ]
  },
  es: {
    description: "Automatización de laboratorio para traslado de muestras, preparación, carga de instrumentos y registros, con muestreo de carbón, mineral y graneles.",
    intro: "En este sitio, la automatización de laboratorio son dos trabajos conectados: el muestreo y la preparación de carbón, mineral y materiales a granel, y la manipulación robótica dentro del laboratorio. El trabajo robótico cubre el traslado de muestras, las tareas del puesto, la carga de instrumentos y el registro de resultados. El límite depende del material, de los instrumentos y de los registros que la planta necesita conservar.",
    sections: [
      {
        title: "Qué cubre aquí la automatización de laboratorio",
        body: "El alcance publicado es muestreo industrial y operaciones de laboratorio. Conecta muestreo, preparación, traslado, ensayo y trazabilidad. No describe diagnóstico clínico, fabricación farmacéutica ni una certificación de laboratorio.",
        points: [
          "Muestreo y preparación de carbón, mineral y graneles",
          "Identidad de la muestra desde el punto de toma hasta el manejo posterior",
          "Traslado robótico, tareas de puesto y carga de instrumentos",
          "Registro del resultado ligado a la muestra y al paso de ensayo"
        ]
      },
      {
        title: "Muestreo, preparación e identidad de la muestra",
        body: "Cuando el material fluye de forma continua, la línea de muestreo y el laboratorio tienen que entregar la misma identidad de muestra al paso siguiente. El alcance publicado incluye módulos de preparación, seguimiento del movimiento y los pasos de trituración, división, sellado y traslado para dejar la muestra lista para el ensayo.",
        points: [
          "Módulos de muestreo y preparación",
          "Trituración, división, sellado y traslado",
          "Identidad y seguimiento del movimiento de la muestra",
          "Una entrega definida entre la línea y el laboratorio"
        ]
      },
      {
        title: "Célula robotizada dentro del laboratorio",
        body: "La manipulación repetitiva puede ocupar una célula robotizada: mover la muestra, hacer la tarea del puesto, cargar el instrumento y registrar el resultado. La carga del instrumento solo es viable si la interfaz con ese instrumento está definida. La página de escenario de laboratorio ilustra este alcance. No es una instalación de cliente terminada.",
        points: [
          "Traslado de muestras entre puestos o instrumentos",
          "Tareas del puesto y carga de instrumentos",
          "Registro de resultados de los pasos de ensayo acordados",
          "Enclavamientos y tratamiento de excepciones escritos en el alcance"
        ]
      },
      {
        title: "Registros, interfaces y aceptación",
        body: "La trazabilidad forma parte del trabajo. La identidad de la muestra, su movimiento y los datos del ensayo necesitan un destino. Si el proyecto incluye la plataforma de datos, eso entra en el alcance de software industrial. Antes del diseño de detalle conviene escribir el protocolo, la lista de señales, las anomalías y la evidencia de aceptación. Las pruebas en fábrica y en planta siguen ese documento.",
        points: [
          "Integración del instrumento y del proceso de ensayo",
          "Registros de calidad y lote cuando la plataforma de datos está en el alcance",
          "Aceptación según muestras, pasos y registros acordados",
          "Formación y documentación técnica en la entrega"
        ]
      }
    ],
    note: "Las páginas de escenario enlazadas ilustran un alcance posible. No son proyectos de un cliente identificado, entregas terminadas ni resultados de rendimiento. Esta página no afirma una acreditación de laboratorio ni una certificación de industria regulada.",
    faq: [
      { question: "¿Qué automatización de laboratorio describe Xiaodu?", answer: "Muestreo y preparación de carbón, mineral y materiales a granel, más el traslado robótico de muestras, las tareas del puesto, la carga de instrumentos y el registro de resultados. El alcance depende del proceso y de las interfaces." },
      { question: "¿Incluye laboratorios clínicos o farmacéuticos?", answer: "Las páginas publicadas describen muestreo industrial y operaciones de laboratorio para materiales como carbón, mineral y graneles, junto con la manipulación robótica y los registros. No describen diagnóstico clínico, producción farmacéutica ni una certificación de laboratorio regulado." },
      { question: "¿Un robot puede cargar instrumentos de laboratorio?", answer: "La carga de instrumentos forma parte del alcance publicado, junto con el traslado de muestras y el registro de resultados. La interfaz del instrumento concreto se define en el proyecto." },
      { question: "¿Las páginas de escenario de laboratorio son instalaciones terminadas?", answer: "No. Ilustran un alcance de sistema posible. No son prueba de un cliente identificado ni de una instalación terminada." }
    ],
    links: [
      { label: "Muestreo y laboratorio automatizados", path: sampling },
      { label: "Célula robotizada", path: workstation },
      { label: "Escenario robótico de laboratorio", path: labCase },
      { label: "Escenario de muestreo de carbón y minerales", path: coalCase },
      { label: "Software industrial y datos", path: software },
      { label: "Automatización robótica", path: robotics },
      { label: "Contactar con Nicole", path: contact }
    ]
  },
  pt: {
    description: "Automação de laboratório para transporte de amostras, preparação, carga de instrumentos e registros, com amostragem de carvão, minério e granéis.",
    intro: "Neste site, automação de laboratório são dois trabalhos ligados: a amostragem e a preparação de carvão, minério e materiais a granel, e a manipulação robótica dentro do laboratório. O trabalho robótico cobre o transporte de amostras, as tarefas do posto, a carga de instrumentos e o registro de resultados. O limite depende do material, dos instrumentos e dos registros que a planta precisa guardar.",
    sections: [
      {
        title: "O que a automação de laboratório cobre aqui",
        body: "O escopo publicado é amostragem industrial e operações de laboratório. Ele liga amostragem, preparação, transporte, ensaio e rastreabilidade. Não descreve diagnóstico clínico, fabricação farmacêutica nem uma certificação de laboratório.",
        points: [
          "Amostragem e preparação de carvão, minério e granéis",
          "Identidade da amostra desde o ponto de coleta até o manuseio seguinte",
          "Transporte robótico, tarefas de posto e carga de instrumentos",
          "Registro do resultado ligado à amostra e à etapa de ensaio"
        ]
      },
      {
        title: "Amostragem, preparação e identidade da amostra",
        body: "Quando o material flui de forma contínua, a linha de amostragem e o laboratório precisam entregar a mesma identidade de amostra à etapa seguinte. O escopo publicado inclui módulos de preparação, rastreamento do movimento e as etapas de britagem, divisão, selagem e transporte para deixar a amostra pronta para ensaio.",
        points: [
          "Módulos de amostragem e preparação",
          "Britagem, divisão, selagem e transporte",
          "Identidade e rastreamento do movimento da amostra",
          "Uma entrega definida entre a linha e o laboratório"
        ]
      },
      {
        title: "Célula robotizada dentro do laboratório",
        body: "O manuseio repetitivo pode ocupar uma célula robotizada: mover a amostra, executar a tarefa do posto, carregar o instrumento e registrar o resultado. A carga do instrumento só é viável se a interface com aquele instrumento estiver definida. A página de cenário do laboratório ilustra esse escopo. Não é uma instalação de cliente concluída.",
        points: [
          "Transporte de amostras entre postos ou instrumentos",
          "Tarefas do posto e carga de instrumentos",
          "Registro dos resultados das etapas de ensaio acordadas",
          "Intertravamentos e tratamento de exceções escritos no escopo"
        ]
      },
      {
        title: "Registros, interfaces e aceitação",
        body: "A rastreabilidade faz parte do trabalho. A identidade da amostra, seu movimento e os dados do ensaio precisam de um destino. Se o projeto inclui a plataforma de dados, isso entra no escopo de software industrial. Antes do projeto detalhado, convém escrever o protocolo, a lista de sinais, as anomalias e a evidência de aceitação. Os testes de fábrica e de campo seguem esse documento.",
        points: [
          "Integração do instrumento e do processo de ensaio",
          "Registros de qualidade e lote quando a plataforma de dados está no escopo",
          "Aceitação conforme amostras, etapas e registros acordados",
          "Treinamento e documentação técnica na entrega"
        ]
      }
    ],
    note: "As páginas de cenário ligadas aqui ilustram um escopo possível. Não são projetos de um cliente identificado, entregas concluídas nem resultados de desempenho. Esta página não afirma um credenciamento de laboratório nem uma certificação de indústria regulada.",
    faq: [
      { question: "Que automação de laboratório a Xiaodu descreve?", answer: "Amostragem e preparação de carvão, minério e materiais a granel, mais o transporte robótico de amostras, as tarefas do posto, a carga de instrumentos e o registro de resultados. O escopo depende do processo e das interfaces." },
      { question: "Isso inclui laboratórios clínicos ou farmacêuticos?", answer: "As páginas publicadas descrevem amostragem industrial e operações de laboratório para materiais como carvão, minério e granéis, junto com a manipulação robótica e os registros. Não descrevem diagnóstico clínico, produção farmacêutica nem certificação de laboratório regulado." },
      { question: "Um robô pode carregar instrumentos de laboratório?", answer: "A carga de instrumentos faz parte do escopo publicado, junto com o transporte de amostras e o registro de resultados. A interface do instrumento específico é definida no projeto." },
      { question: "As páginas de cenário de laboratório são instalações concluídas?", answer: "Não. Elas ilustram um escopo possível. Não são prova de um cliente identificado nem de uma instalação concluída." }
    ],
    links: [
      { label: "Amostragem e laboratório automatizados", path: sampling },
      { label: "Célula robotizada", path: workstation },
      { label: "Cenário robótico de laboratório", path: labCase },
      { label: "Cenário de amostragem de carvão e minerais", path: coalCase },
      { label: "Software industrial e dados", path: software },
      { label: "Automação robótica", path: robotics },
      { label: "Falar com Nicole", path: contact }
    ]
  },
  ru: {
    description: "Лабораторная автоматизация: перевозка проб, подготовка, загрузка приборов и прослеживаемые записи, включая отбор проб угля, руды и сыпучих материалов.",
    intro: "На этом сайте лабораторная автоматизация — это две связанные задачи: отбор и подготовка проб угля, руды и сыпучих материалов, а также роботизированная работа внутри лаборатории. Роботизированная часть включает перевозку проб, операции на станции, загрузку приборов и запись результатов. Граница зависит от материала, приборов и записей, которые площадка должна сохранять.",
    sections: [
      {
        title: "Что здесь означает лабораторная автоматизация",
        body: "Опубликованный объём — промышленный отбор проб и лабораторные операции. Он связывает отбор, подготовку, перемещение, испытание и прослеживаемость. Он не описывает клиническую диагностику, фармацевтическое производство или сертификацию лаборатории.",
        points: [
          "Отбор и подготовка проб угля, руды и сыпучих материалов",
          "Идентичность пробы от точки отбора до дальнейшей обработки",
          "Роботизированная перевозка, операции станции и загрузка приборов",
          "Запись результата, привязанная к пробе и шагу испытания"
        ]
      },
      {
        title: "Отбор, подготовка и идентичность пробы",
        body: "При непрерывном потоке материала линия отбора и лаборатория должны передать одну и ту же идентичность пробы на следующий шаг. Опубликованный объём включает модули подготовки, отслеживание движения, а также дробление, сокращение, герметизацию и перемещение, чтобы проба была готова к испытанию.",
        points: [
          "Модули отбора и подготовки проб",
          "Дробление, сокращение, герметизация и перемещение",
          "Идентичность пробы и отслеживание движения",
          "Определённая передача между линией и лабораторией"
        ]
      },
      {
        title: "Роботизированная станция внутри лаборатории",
        body: "Повторяющиеся лабораторные действия можно собрать на роботизированной рабочей станции: переместить пробу, выполнить операцию, загрузить прибор и записать результат. Загрузка прибора возможна, когда интерфейс этого прибора определён. Страница лабораторного сценария показывает этот объём как иллюстрацию, а не как завершённую установку заказчика.",
        points: [
          "Перевозка проб между постами или приборами",
          "Операции станции и загрузка приборов",
          "Запись результатов согласованных шагов испытания",
          "Блокировки безопасности и обработка отклонений, записанные в объём"
        ]
      },
      {
        title: "Записи, интерфейсы и приёмка",
        body: "Прослеживаемость — часть работы. Идентичность пробы, её движение и данные испытания должны куда-то записываться. Если проект включает платформу данных, это входит в объём промышленного ПО. До детального проектирования следует записать протокол, перечень сигналов, отклонения и доказательства приёмки. Заводские и площадочные испытания идут по этому документу.",
        points: [
          "Интеграция прибора и процесса испытания",
          "Записи качества и партии, если платформа данных входит в объём",
          "Приёмка по согласованным пробам, шагам и записям",
          "Обучение и техническая документация при передаче"
        ]
      }
    ],
    note: "Связанные страницы сценариев иллюстрируют возможный объём. Это не проекты названного заказчика, не завершённые поставки и не показатели производительности. Эта страница не заявляет об аккредитации лаборатории или сертификации регулируемой отрасли.",
    faq: [
      { question: "Какую лабораторную автоматизацию описывает Xiaodu?", answer: "Отбор и подготовку проб угля, руды и сыпучих материалов, а также роботизированную перевозку проб, операции станции, загрузку приборов и запись результатов. Объём зависит от процесса и интерфейсов." },
      { question: "Сюда входят клинические или фармацевтические лаборатории?", answer: "Опубликованные страницы описывают промышленный отбор проб и лабораторные операции для таких материалов, как уголь, руда и сыпучие, вместе с роботизированной обработкой и записями. Они не описывают клиническую диагностику, фармацевтическое производство или сертификацию регулируемой лаборатории." },
      { question: "Может ли робот загружать лабораторные приборы?", answer: "Загрузка приборов входит в опубликованный объём вместе с перевозкой проб и записью результатов. Интерфейс конкретного прибора определяется в проекте." },
      { question: "Страницы лабораторных сценариев — это завершённые установки?", answer: "Нет. Они иллюстрируют возможный объём системы. Это не доказательство названного заказчика или завершённой установки." }
    ],
    links: [
      { label: "Автоотбор проб и лаборатория", path: sampling },
      { label: "Роботизированная рабочая станция", path: workstation },
      { label: "Сценарий роботизации лаборатории", path: labCase },
      { label: "Сценарий отбора проб угля и минералов", path: coalCase },
      { label: "Промышленное ПО и данные", path: software },
      { label: "Роботизация", path: robotics },
      { label: "Связаться с Nicole", path: contact }
    ]
  }
};

export const TOPIC_CALLOUT = {
  en: {
    eyebrow: "WORKSTATIONS AND LABORATORIES",
    title: "Robotic workstations and laboratory automation",
    text: "Two scopes are written out in full: how a robotic workstation is put together, and how laboratory automation covers sampling, instrument loading and records.",
    links: [
      { label: "Robotic workstation", path: workstation },
      { label: "Laboratory automation", path: lab }
    ]
  },
  "zh-cn": {
    eyebrow: "工作站与实验室",
    title: "机器人工作站与实验室自动化",
    text: "两个范围有单独说明：机器人工作站如何组成，以及实验室自动化如何覆盖取样制样、仪器上料和记录。",
    links: [
      { label: "机器人工作站", path: workstation },
      { label: "实验室自动化", path: lab }
    ]
  },
  "zh-tw": {
    eyebrow: "工作站與實驗室",
    title: "機器人工作站與實驗室自動化",
    text: "兩個範圍有單獨說明：機器人工作站如何組成，以及實驗室自動化如何涵蓋取樣製樣、儀器上料和紀錄。",
    links: [
      { label: "機器人工作站", path: workstation },
      { label: "實驗室自動化", path: lab }
    ]
  },
  ja: {
    eyebrow: "ワークステーションとラボ",
    title: "ロボットワークステーションとラボ自動化",
    text: "二つの範囲を個別に説明しています。ロボットワークステーションの構成と、ラボ自動化が扱う採取、装置投入、記録です。",
    links: [
      { label: "ロボットワークステーション", path: workstation },
      { label: "ラボ自動化", path: lab }
    ]
  },
  es: {
    eyebrow: "CÉLULA Y LABORATORIO",
    title: "Célula robotizada y automatización de laboratorio",
    text: "Hay dos alcances escritos por separado: cómo se compone una célula robotizada y cómo la automatización de laboratorio cubre el muestreo, la carga de instrumentos y los registros.",
    links: [
      { label: "Célula robotizada", path: workstation },
      { label: "Automatización de laboratorio", path: lab }
    ]
  },
  pt: {
    eyebrow: "CÉLULA E LABORATÓRIO",
    title: "Célula robotizada e automação de laboratório",
    text: "Dois escopos estão descritos à parte: como uma célula robotizada é composta e como a automação de laboratório cobre amostragem, carga de instrumentos e registros.",
    links: [
      { label: "Célula robotizada", path: workstation },
      { label: "Automação de laboratório", path: lab }
    ]
  },
  ru: {
    eyebrow: "СТАНЦИЯ И ЛАБОРАТОРИЯ",
    title: "Роботизированная станция и лабораторная автоматизация",
    text: "Два объёма описаны отдельно: из чего состоит роботизированная рабочая станция и как лабораторная автоматизация закрывает отбор проб, загрузку приборов и записи.",
    links: [
      { label: "Роботизированная рабочая станция", path: workstation },
      { label: "Лабораторная автоматизация", path: lab }
    ]
  }
};

function reading(eyebrow, title, text, links) {
  return { eyebrow, title, text, links };
}

const read = {
  en: "RELATED PAGE",
  "zh-cn": "相关页面",
  "zh-tw": "相關頁面",
  ja: "関連ページ",
  es: "PÁGINA RELACIONADA",
  pt: "PÁGINA RELACIONADA",
  ru: "СВЯЗАННАЯ СТРАНИЦА"
};

export const TOPIC_READINGS = {
  "solutions/robotic-automation": {
    en: reading(read.en, "Robotic workstation", "Machine tending, handling, assembly, palletizing and laboratory tasks are planned as one workstation: robot, gripper, fixtures, safety interlocks and cycle time, connected to the machines already on site.", [{ label: "Robotic workstation", path: workstation }]),
    "zh-cn": reading(read["zh-cn"], "机器人工作站", "上下料、搬运、装配、码垛和实验室操作，会落在一个机器人工作站里：机器人、夹具、外围设备、安全联锁和节拍，并与现场已有设备连接。", [{ label: "机器人工作站", path: workstation }]),
    "zh-tw": reading(read["zh-tw"], "機器人工作站", "上下料、搬運、組裝、碼垛和實驗室操作，會落在一個機器人工作站裡：機器人、夾具、周邊設備、安全聯鎖和節拍，並與現場既有設備連接。", [{ label: "機器人工作站", path: workstation }]),
    ja: reading(read.ja, "ロボットワークステーション", "供給・排出、搬送、組立、パレタイジング、ラボ作業は、一つのロボットワークステーションとして計画します。ロボット、ハンド、治具、安全インターロック、タクトを既設設備と接続します。", [{ label: "ロボットワークステーション", path: workstation }]),
    es: reading(read.es, "Célula robotizada", "La carga de máquinas, la manipulación, el montaje, el paletizado y las tareas de laboratorio se plantean como una célula robotizada: robot, pinza, utillaje, enclavamientos y tiempo de ciclo, conectada a las máquinas existentes.", [{ label: "Célula robotizada", path: workstation }]),
    pt: reading(read.pt, "Célula robotizada", "A carga de máquinas, a movimentação, a montagem, a paletização e as tarefas de laboratório são planejadas como uma célula robotizada: robô, garra, dispositivos, intertravamentos e ciclo, ligada às máquinas existentes.", [{ label: "Célula robotizada", path: workstation }]),
    ru: reading(read.ru, "Роботизированная рабочая станция", "Загрузка, перемещение, сборка, паллетирование и лабораторные операции планируются как одна роботизированная рабочая станция: робот, захват, оснастка, блокировки и такт, с подключением к уже установленным машинам.", [{ label: "Роботизированная рабочая станция", path: workstation }])
  },
  "solutions/automated-sampling-lab": {
    en: reading(read.en, "Laboratory automation", "Sampling, preparation, transfer, instrument loading and result recording for coal, ore and bulk materials are set out on the laboratory automation page, including the robotic workstation tasks inside the lab.", [{ label: "Laboratory automation", path: lab }]),
    "zh-cn": reading(read["zh-cn"], "实验室自动化", "煤炭、矿石和大宗物料的取样、制样、转运、仪器上料和结果记录，写在实验室自动化页面里，包括实验室内的机器人工作站任务。", [{ label: "实验室自动化", path: lab }]),
    "zh-tw": reading(read["zh-tw"], "實驗室自動化", "煤炭、礦石和大宗物料的取樣、製樣、轉運、儀器上料和結果紀錄，寫在實驗室自動化頁面裡，包括實驗室內的機器人工作站任務。", [{ label: "實驗室自動化", path: lab }]),
    ja: reading(read.ja, "ラボ自動化", "石炭、鉱石、バルク材の採取、調製、搬送、装置投入、結果記録はラボ自動化のページにまとめています。ラボ内のロボットワークステーション作業も含みます。", [{ label: "ラボ自動化", path: lab }]),
    es: reading(read.es, "Automatización de laboratorio", "El muestreo, la preparación, el traslado, la carga de instrumentos y el registro de resultados para carbón, mineral y graneles están en la página de automatización de laboratorio, incluida la célula robotizada dentro del laboratorio.", [{ label: "Automatización de laboratorio", path: lab }]),
    pt: reading(read.pt, "Automação de laboratório", "A amostragem, a preparação, o transporte, a carga de instrumentos e o registro de resultados para carvão, minério e granéis estão na página de automação de laboratório, incluindo a célula robotizada dentro do laboratório.", [{ label: "Automação de laboratório", path: lab }]),
    ru: reading(read.ru, "Лабораторная автоматизация", "Отбор, подготовка, перемещение, загрузка приборов и запись результатов для угля, руды и сыпучих описаны на странице лабораторной автоматизации, включая роботизированную станцию внутри лаборатории.", [{ label: "Лабораторная автоматизация", path: lab }])
  },
  "cases/flexible-robotic-workstation": {
    en: reading(read.en, "What the workstation includes", "This scenario illustrates changeable tooling and recipe programs for high-mix work. The workstation page explains the cell scope that scenario is drawn from.", [{ label: "Robotic workstation", path: workstation }]),
    "zh-cn": reading(read["zh-cn"], "工作站包含什么", "这个示意场景说明多品种生产中的可换工装和配方程序。工作站页面说明该场景所依据的单元范围。", [{ label: "机器人工作站", path: workstation }]),
    "zh-tw": reading(read["zh-tw"], "工作站包含什麼", "這個示意情境說明多品種生產中的可換工裝和配方程式。工作站頁面說明該情境所依據的單元範圍。", [{ label: "機器人工作站", path: workstation }]),
    ja: reading(read.ja, "ワークステーションの範囲", "このシナリオは、多品種向けの交換治具とレシピプログラムの例です。ワークステーションのページで、その元になるセル範囲を説明しています。", [{ label: "ロボットワークステーション", path: workstation }]),
    es: reading(read.es, "Qué incluye la célula", "Este escenario ilustra utillajes intercambiables y programas por receta. La página de la célula robotizada explica el alcance del que sale este ejemplo.", [{ label: "Célula robotizada", path: workstation }]),
    pt: reading(read.pt, "O que a célula inclui", "Este cenário ilustra dispositivos intercambiáveis e programas por receita. A página da célula robotizada explica o escopo de onde sai este exemplo.", [{ label: "Célula robotizada", path: workstation }]),
    ru: reading(read.ru, "Что входит в станцию", "Этот сценарий иллюстрирует сменную оснастку и программы по рецептам. Страница рабочей станции объясняет объём, из которого взят пример.", [{ label: "Роботизированная рабочая станция", path: workstation }])
  },
  "cases/laboratory-robotic-automation": {
    en: reading(read.en, "Laboratory scope behind this scenario", "This scenario illustrates sample transport, workstation tasks, instrument loading and result recording. The laboratory page states the published boundary, and the workstation page states the cell scope.", [{ label: "Laboratory automation", path: lab }, { label: "Robotic workstation", path: workstation }]),
    "zh-cn": reading(read["zh-cn"], "这个场景背后的实验室范围", "这个示意场景说明样品转运、工作站任务、仪器上料和结果记录。实验室页面写明已公开的边界，工作站页面写明单元范围。", [{ label: "实验室自动化", path: lab }, { label: "机器人工作站", path: workstation }]),
    "zh-tw": reading(read["zh-tw"], "這個情境背後的實驗室範圍", "這個示意情境說明樣品轉運、工作站任務、儀器上料和結果紀錄。實驗室頁面寫明已公開的邊界，工作站頁面寫明單元範圍。", [{ label: "實驗室自動化", path: lab }, { label: "機器人工作站", path: workstation }]),
    ja: reading(read.ja, "このシナリオの範囲", "このシナリオは試料搬送、ワークステーション作業、装置投入、結果記録の例です。ラボのページに公開範囲、ワークステーションのページにセル範囲を書いています。", [{ label: "ラボ自動化", path: lab }, { label: "ロボットワークステーション", path: workstation }]),
    es: reading(read.es, "Alcance de laboratorio de este escenario", "Este escenario ilustra el traslado de muestras, las tareas del puesto, la carga de instrumentos y el registro de resultados. La página de laboratorio fija el límite publicado, y la de célula robotizada el alcance de la célula.", [{ label: "Automatización de laboratorio", path: lab }, { label: "Célula robotizada", path: workstation }]),
    pt: reading(read.pt, "Escopo de laboratório deste cenário", "Este cenário ilustra o transporte de amostras, as tarefas do posto, a carga de instrumentos e o registro de resultados. A página de laboratório fixa o limite publicado, e a da célula robotizada o escopo da célula.", [{ label: "Automação de laboratório", path: lab }, { label: "Célula robotizada", path: workstation }]),
    ru: reading(read.ru, "Лабораторный объём этого сценария", "Этот сценарий иллюстрирует перевозку проб, операции станции, загрузку приборов и запись результатов. Страница лаборатории задаёт опубликованную границу, страница станции — объём ячейки.", [{ label: "Лабораторная автоматизация", path: lab }, { label: "Роботизированная рабочая станция", path: workstation }])
  },
  "cases/robot-machine-tending-inspection": {
    en: reading(read.en, "The cell this scenario belongs to", "Robot loading, fixture changeover, vision inspection and machine-status collection are one workstation scope. The workstation page sets out that scope without treating this scenario as a completed project.", [{ label: "Robotic workstation", path: workstation }]),
    "zh-cn": reading(read["zh-cn"], "这个场景所属的工作站", "机器人上下料、夹具更换、视觉检测和设备状态采集，属于同一个工作站范围。工作站页面说明该范围，并不把本场景当成已完成项目。", [{ label: "机器人工作站", path: workstation }]),
    "zh-tw": reading(read["zh-tw"], "這個情境所屬的工作站", "機器人上下料、夾具更換、視覺檢測和設備狀態採集，屬於同一個工作站範圍。工作站頁面說明該範圍，並不把本情境當成已完成專案。", [{ label: "機器人工作站", path: workstation }]),
    ja: reading(read.ja, "このシナリオが属するセル", "ロボット投入、治具交換、画像検査、設備状態の収集は一つのワークステーション範囲です。ワークステーションのページはその範囲を説明し、このシナリオを完了案件としては扱いません。", [{ label: "ロボットワークステーション", path: workstation }]),
    es: reading(read.es, "La célula de este escenario", "La carga con robot, el cambio de utillaje, la inspección visual y el estado de máquina forman el alcance de una célula robotizada. Esa página lo explica sin tratar este escenario como un proyecto terminado.", [{ label: "Célula robotizada", path: workstation }]),
    pt: reading(read.pt, "A célula deste cenário", "A carga com robô, a troca de dispositivo, a inspeção visual e o estado da máquina formam o escopo de uma célula robotizada. Essa página explica o escopo sem tratar este cenário como um projeto concluído.", [{ label: "Célula robotizada", path: workstation }]),
    ru: reading(read.ru, "Ячейка этого сценария", "Загрузка роботом, смена оснастки, визуальный контроль и состояние оборудования — это объём одной рабочей станции. Страница станции описывает его и не считает этот сценарий завершённым проектом.", [{ label: "Роботизированная рабочая станция", path: workstation }])
  },
  "industries/precision-manufacturing": {
    en: reading(read.en, "Robotic workstation", "Machine tending, assembly and in-cell inspection for precision manufacturing are planned as a robotic workstation, then connected to the machines and controls already on the line.", [{ label: "Robotic workstation", path: workstation }, { label: "Robotic automation", path: robotics }]),
    "zh-cn": reading(read["zh-cn"], "机器人工作站", "精密制造里的上下料、装配和单元内检测，按机器人工作站来规划，再接到产线上已有的设备和控制系统。", [{ label: "机器人工作站", path: workstation }, { label: "机器人自动化", path: robotics }]),
    "zh-tw": reading(read["zh-tw"], "機器人工作站", "精密製造裡的上下料、組裝和單元內檢測，按機器人工作站來規劃，再接到產線上既有的設備和控制系統。", [{ label: "機器人工作站", path: workstation }, { label: "機器人自動化", path: robotics }]),
    ja: reading(read.ja, "ロボットワークステーション", "精密製造での供給・排出、組立、セル内検査はロボットワークステーションとして計画し、ライン上の既設設備と制御に接続します。", [{ label: "ロボットワークステーション", path: workstation }, { label: "ロボット自動化", path: robotics }]),
    es: reading(read.es, "Célula robotizada", "La carga de máquinas, el montaje y la inspección en célula para manufactura de precisión se planifican como una célula robotizada y se conectan a las máquinas y controles que ya están en la línea.", [{ label: "Célula robotizada", path: workstation }, { label: "Automatización robótica", path: robotics }]),
    pt: reading(read.pt, "Célula robotizada", "A carga de máquinas, a montagem e a inspeção na célula para manufatura de precisão são planejadas como uma célula robotizada e ligadas às máquinas e aos controles que já estão na linha.", [{ label: "Célula robotizada", path: workstation }, { label: "Automação robótica", path: robotics }]),
    ru: reading(read.ru, "Роботизированная рабочая станция", "Загрузка, сборка и контроль в ячейке для точного производства планируются как роботизированная рабочая станция и подключаются к машинам и управлению, которые уже стоят на линии.", [{ label: "Роботизированная рабочая станция", path: workstation }, { label: "Роботизация", path: robotics }])
  },
  "industries/mining-bulk-materials": {
    en: reading(read.en, "Laboratory automation", "Sampling, preparation and the handoff into laboratory testing for coal, ore and bulk materials are described on the laboratory automation page.", [{ label: "Laboratory automation", path: lab }, { label: "Automated sampling", path: sampling }]),
    "zh-cn": reading(read["zh-cn"], "实验室自动化", "煤炭、矿石和大宗物料的取样、制样，以及交到实验室检测，写在实验室自动化页面。", [{ label: "实验室自动化", path: lab }, { label: "自动取制样", path: sampling }]),
    "zh-tw": reading(read["zh-tw"], "實驗室自動化", "煤炭、礦石和大宗物料的取樣、製樣，以及交到實驗室檢測，寫在實驗室自動化頁面。", [{ label: "實驗室自動化", path: lab }, { label: "自動取製樣", path: sampling }]),
    ja: reading(read.ja, "ラボ自動化", "石炭、鉱石、バルク材の採取、試料調製、ラボ試験への引き渡しは、ラボ自動化のページに書いています。", [{ label: "ラボ自動化", path: lab }, { label: "自動サンプリング", path: sampling }]),
    es: reading(read.es, "Automatización de laboratorio", "El muestreo, la preparación y la entrega al ensayo de laboratorio para carbón, mineral y graneles están descritos en la página de automatización de laboratorio.", [{ label: "Automatización de laboratorio", path: lab }, { label: "Muestreo automatizado", path: sampling }]),
    pt: reading(read.pt, "Automação de laboratório", "A amostragem, a preparação e a entrega ao ensaio de laboratório para carvão, minério e granéis estão descritas na página de automação de laboratório.", [{ label: "Automação de laboratório", path: lab }, { label: "Amostragem automatizada", path: sampling }]),
    ru: reading(read.ru, "Лабораторная автоматизация", "Отбор, подготовка и передача на лабораторное испытание для угля, руды и сыпучих описаны на странице лабораторной автоматизации.", [{ label: "Лабораторная автоматизация", path: lab }, { label: "Автоматический отбор проб", path: sampling }])
  }
};
