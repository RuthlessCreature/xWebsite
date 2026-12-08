import aiSop, { aiSopPagePaths, aiSopPageUrl } from "./ai-sop.js";
import { projectEmailAddress, sendProjectEmail } from "./project-email.js";
import { AUTOMATION_GUIDE, AUTOMATION_GUIDE_SLUG } from "./industrial-automation-guide.js";
import { SOLUTION_OVERVIEW } from "./industrial-automation-overview.js";
import { LABORATORY_PAGES, TOPIC_CALLOUT, TOPIC_READINGS, WORKSTATION_PAGES, WORKSTATION_SLUG } from "./topic-pages.js";

const BASE = "https://xiaodu.tech";

const LANGS = {
  "zh-cn": { asset: "zh-CN", label: "简中" },
  "zh-tw": { asset: "zh-TW", label: "繁中" },
  "en": { asset: "en", label: "EN" },
  "ja": { asset: "ja", label: "日本語" },
  "es": { asset: "es", label: "ES" },
  "pt": { asset: "pt", label: "PT" },
  "ru": { asset: "ru", label: "RU" }
};

const SOLUTIONS = [
  { slug:"robotic-automation", id:"1", image:"https://images.pexels.com/photos/18471441/pexels-photo-18471441/free-photo-of-robots-are-working-in-a-factory-with-a-machine.jpeg?auto=compress&dpr=1&h=900&w=1600" },
  { slug:"machine-vision", id:"2", image:"https://images.pexels.com/photos/29320998/pexels-photo-29320998/free-photo-of-advanced-robotic-arm-in-mexico-city-laboratory.jpeg?auto=compress&dpr=1&h=900&w=1600" },
  { slug:"automated-sampling-lab", id:"3", image:"https://images.pexels.com/photos/32778341/pexels-photo-32778341/free-photo-of-advanced-robotic-automation-in-laboratory.jpeg?auto=compress&dpr=1&h=900&w=1600" },
  { slug:"custom-equipment-integration", id:"4", image:"https://images.pexels.com/photos/34222005/pexels-photo-34222005/free-photo-of-automated-factory-conveyor-system-in-operation.jpeg?auto=compress&dpr=1&h=900&w=1600" },
  { slug:"industrial-software-data", id:"5", image:"https://images.pexels.com/photos/32845700/pexels-photo-32845700/free-photo-of-engineer-at-control-room-monitoring-screens.jpeg?auto=compress&dpr=1&h=900&w=1600" },
  { slug:"intelligent-workflow-automation", id:"6", image:"https://images.pexels.com/photos/32529341/pexels-photo-32529341/free-photo-of-advanced-control-room-in-el-agustino-lima.jpeg?auto=compress&dpr=1&h=900&w=1600" }
];

const INDUSTRIES = [
  { slug:"mining-bulk-materials", key:"mining", cases:["1","5"], solutions:["3","4","5"] },
  { slug:"precision-manufacturing", key:"manufacturing", cases:["2","4"], solutions:["1","2","4"] },
  { slug:"laboratory-automation", key:"laboratory", cases:["3","1"], solutions:["1","3","5"] },
  { slug:"logistics-warehousing", key:"logistics", cases:["7","8"], solutions:["1","2","5"] },
  { slug:"process-heavy-industry", key:"heavy", cases:["5","6","8"], solutions:["4","5","6"] }
];

const CASES = [
  { slug:"automated-coal-mineral-sampling", id:"1", image:"https://images.pexels.com/photos/2101137/pexels-photo-2101137.jpeg?auto=compress&cs=tinysrgb&w=1600", related:["3","5"], scope:["solution.3.a","solution.3.b","solution.3.c","solution.5.b"] },
  { slug:"robot-machine-tending-inspection", id:"2", image:"https://images.pexels.com/photos/18471441/pexels-photo-18471441/free-photo-of-robots-are-working-in-a-factory-with-a-machine.jpeg?auto=compress&dpr=1&h=900&w=1600", related:["1","2"], scope:["solution.1.a","solution.1.b","solution.2.b","solution.2.c"] },
  { slug:"laboratory-robotic-automation", id:"3", image:"https://images.pexels.com/photos/32778341/pexels-photo-32778341/free-photo-of-advanced-robotic-automation-in-laboratory.jpeg?auto=compress&dpr=1&h=900&w=1600", related:["1","3"], scope:["solution.3.b","solution.3.c","solution.1.b","solution.1.c"] },
  { slug:"flexible-robotic-workstation", id:"4", image:"https://images.pexels.com/photos/29320998/pexels-photo-29320998/free-photo-of-advanced-robotic-arm-in-mexico-city-laboratory.jpeg?auto=compress&dpr=1&h=900&w=1600", related:["1","4"], scope:["solution.1.a","solution.1.b","solution.1.c","solution.4.a"] },
  { slug:"conveyor-robot-retrofit", id:"5", image:"https://images.pexels.com/photos/34222005/pexels-photo-34222005/free-photo-of-automated-factory-conveyor-system-in-operation.jpeg?auto=compress&dpr=1&h=900&w=1600", related:["1","4"], scope:["solution.4.b","solution.4.c","solution.1.b","solution.1.c"] },
  { slug:"production-equipment-data-platform", id:"6", image:"https://images.pexels.com/photos/32845700/pexels-photo-32845700/free-photo-of-engineer-at-control-room-monitoring-screens.jpeg?auto=compress&dpr=1&h=900&w=1600", related:["5","6"], scope:["solution.5.a","solution.5.b","solution.5.c","solution.6.b"] },
  { slug:"warehouse-vision-handling", id:"7", image:"https://images.pexels.com/photos/36522028/pexels-photo-36522028/free-photo-of-automated-warehouse-robotic-system-with-blue-crates.jpeg?auto=compress&dpr=1&h=900&w=1600", related:["1","2"], scope:["solution.1.a","solution.1.b","solution.2.a","solution.2.c"] },
  { slug:"remote-monitoring-service", id:"8", image:"https://images.pexels.com/photos/32529341/pexels-photo-32529341/free-photo-of-advanced-control-room-in-el-agustino-lima.jpeg?auto=compress&dpr=1&h=900&w=1600", related:["5","6"], scope:["solution.5.a","solution.5.c","solution.6.b","solution.6.c"] }
];

const UI = {
  "zh-cn": {home:"首页", solutions:"解决方案", cases:"项目示例", process:"交付流程", about:"关于我们", contact:"联系我们", scope:"典型交付范围", delivery:"项目如何推进", relatedCases:"相关项目范围示例", relatedSolutions:"相关解决方案", discuss:"讨论你的项目", ctaTitle:"把现场照片、图纸或需求发给 Yusuf。", ctaText:"先判断能不能做、怎么做、风险在哪里，再进入正式方案。", back:"返回首页", global:"面向海外项目交付", project:"项目示意", solution:"解决方案", contactYusuf:"电话联系 Yusuf", phoneLabel:"电话", emailLabel:"联系邮箱", businessEmailLabel:"业务邮箱"},
  "zh-tw": {home:"首頁", solutions:"解決方案", cases:"專案示例", process:"交付流程", about:"關於我們", contact:"聯絡我們", scope:"典型交付範圍", delivery:"專案如何推進", relatedCases:"相關專案範圍示例", relatedSolutions:"相關解決方案", discuss:"討論你的專案", ctaTitle:"把現場照片、圖紙或需求發給 Yusuf。", ctaText:"先判斷能不能做、怎麼做、風險在哪裡，再進入正式方案。", back:"返回首頁", global:"面向海外專案交付", project:"專案示意", solution:"解決方案", contactYusuf:"電話聯絡 Yusuf", phoneLabel:"電話", emailLabel:"聯絡郵箱", businessEmailLabel:"業務郵箱"},
  "en": {home:"Home", solutions:"Solutions", cases:"Scenarios", process:"Delivery", about:"About", contact:"Contact", scope:"Typical Delivery Scope", delivery:"How the Project Moves Forward", relatedCases:"Related Scope Examples", relatedSolutions:"Related Solutions", discuss:"Discuss Your Project", ctaTitle:"Send Yusuf your site photos, drawings or requirements.", ctaText:"We assess feasibility, approach and risk first, then move into a formal proposal.", back:"Back to Home", global:"Built for International Project Delivery", project:"Illustrative Scenario", solution:"Solution", contactYusuf:"Call Yusuf", phoneLabel:"Phone", emailLabel:"Direct email", businessEmailLabel:"Business email"},
  "ja": {home:"ホーム", solutions:"ソリューション", cases:"シナリオ例", process:"導入プロセス", about:"会社情報", contact:"お問い合わせ", scope:"主な納入範囲", delivery:"プロジェクトの進め方", relatedCases:"関連するシステム範囲例", relatedSolutions:"関連ソリューション", discuss:"プロジェクトを相談", ctaTitle:"現場写真、図面、要件を Yusuf へお送りください。", ctaText:"実現可能性、方法、リスクを整理してから正式提案へ進みます。", back:"ホームへ戻る", global:"海外プロジェクト対応", project:"想定シナリオ", solution:"ソリューション", contactYusuf:"Yusuf に電話", phoneLabel:"電話", emailLabel:"連絡用メール", businessEmailLabel:"業務用メール"},
  "es": {home:"Inicio", solutions:"Soluciones", cases:"Escenarios", process:"Entrega", about:"Nosotros", contact:"Contacto", scope:"Alcance típico de entrega", delivery:"Cómo avanza el proyecto", relatedCases:"Ejemplos de alcance relacionados", relatedSolutions:"Soluciones relacionadas", discuss:"Hablemos de su proyecto", ctaTitle:"Envíe a Yusuf fotos de planta, planos o requisitos.", ctaText:"Primero evaluamos viabilidad, enfoque y riesgos; después preparamos la propuesta formal.", back:"Volver al inicio", global:"Preparados para proyectos internacionales", project:"Escenario ilustrativo", solution:"Solución", contactYusuf:"Teléfono: Yusuf", phoneLabel:"Teléfono", emailLabel:"Correo directo", businessEmailLabel:"Correo comercial"},
  "pt": {home:"Início", solutions:"Soluções", cases:"Cenários", process:"Entrega", about:"Sobre nós", contact:"Contato", scope:"Escopo típico de entrega", delivery:"Como o projeto avança", relatedCases:"Exemplos de escopo relacionados", relatedSolutions:"Soluções relacionadas", discuss:"Fale sobre seu projeto", ctaTitle:"Envie para Yusuf fotos da planta, desenhos ou requisitos.", ctaText:"Primeiro avaliamos viabilidade, abordagem e riscos; depois avançamos para a proposta formal.", back:"Voltar ao início", global:"Preparados para projetos internacionais", project:"Cenário ilustrativo", solution:"Solução", contactYusuf:"Telefone: Yusuf", phoneLabel:"Telefone", emailLabel:"E-mail direto", businessEmailLabel:"E-mail comercial"},
  "ru": {home:"Главная", solutions:"Решения", cases:"Сценарии", process:"Реализация", about:"О компании", contact:"Контакты", scope:"Типовой объём поставки", delivery:"Как ведётся проект", relatedCases:"Примеры возможного объёма", relatedSolutions:"Связанные решения", discuss:"Обсудить проект", ctaTitle:"Пришлите Yusuf фото площадки, чертежи или требования.", ctaText:"Сначала оцениваем реализуемость, подход и риски, затем готовим формальное предложение.", back:"На главную", global:"Готовы к международным проектам", project:"Иллюстративный сценарий", solution:"Решение", contactYusuf:"Телефон: Yusuf", phoneLabel:"Телефон", emailLabel:"Прямой email", businessEmailLabel:"Рабочий email"}
};

const INQUIRY_UI = {
  "zh-cn": {
    title:"告诉我们你的项目", intro:"咨询工业自动化项目时，可提交产品或物料、目标节拍、现有设备与接口、现场位置和时间要求。现场照片、图纸、设备清单均可先发；我们先评估技术可行性、系统边界和主要风险，再讨论方案与交付。",
    eyebrow:"PROJECT INQUIRY", basics:"基本信息", project:"项目需求", files:"项目资料", company:"公司名称", name:"联系人", email:"邮箱", phone:"电话 / WhatsApp / 微信", country:"国家 / 地区",
    type:"项目类型", budget:"预算范围", timeline:"期望时间", contact:"首选联系方式", description:"请描述现场、问题、目标和已知约束", upload:"上传现场照片 / PDF / 图纸 / 资料", uploadHint:"最多 5 个文件；自动邮件模式下附件总量不超过 4 MB。STEP/DWG 等大文件可先提交询盘后再邮件发送。",
    consent:"我同意珠海小度智能科技有限公司使用这些信息与我联系并评估项目。", submit:"提交项目询盘", sending:"正在提交…", required:"请填写必填项并同意联系。",
    success:"询盘已生成", emailed:"项目资料已自动发送给 Yusuf。", fallback:"Cloudflare 邮件通道尚未启用。询盘编号已生成，请点下面按钮打开邮件客户端完成发送。",
    openEmail:"打开邮件客户端", copy:"复制项目摘要", copied:"已复制", attachNote:"如果你选择了附件，请在邮件客户端里把这些文件重新附上。",
    id:"询盘编号", direct:"也可以直接联系 Yusuf", projectTypes:["机器人自动化","机器视觉与检测","自动取制样 / 实验室自动化","定制设备 / 产线集成","工业软件 / 数据平台","流程自动化","其他"],
    budgets:["待评估","USD 10k 以下","USD 10k–50k","USD 50k–200k","USD 200k–500k","USD 500k 以上"],
    timelines:["待评估","1个月内","1–3个月","3–6个月","6–12个月","12个月以上"]
  },
  "zh-tw": {
    title:"告訴我們你的專案", intro:"諮詢工業自動化專案時，可提交產品或物料、目標節拍、既有設備與介面、現場位置和時程要求。現場照片、圖紙、設備清單都可先提供；我們先評估技術可行性、系統邊界與主要風險，再討論方案與交付。",
    eyebrow:"PROJECT INQUIRY", basics:"基本資訊", project:"專案需求", files:"專案資料", company:"公司名稱", name:"聯絡人", email:"Email", phone:"電話 / WhatsApp / 微信", country:"國家 / 地區",
    type:"專案類型", budget:"預算範圍", timeline:"期望時間", contact:"首選聯絡方式", description:"請描述現場、問題、目標與已知限制", upload:"上傳現場照片 / PDF / 圖紙 / 資料", uploadHint:"最多 5 個檔案；自動郵件模式下附件總量不超過 4 MB。STEP/DWG 等大檔案可先提交詢盤後再寄送。",
    consent:"我同意珠海小度智能科技有限公司使用這些資訊與我聯絡並評估專案。", submit:"提交專案詢盤", sending:"正在提交…", required:"請填寫必填欄位並同意聯絡。",
    success:"詢盤已建立", emailed:"專案資料已自動寄給 Yusuf。", fallback:"Cloudflare 郵件通道尚未啟用。詢盤編號已建立，請點下方按鈕開啟郵件客戶端完成寄送。",
    openEmail:"開啟郵件客戶端", copy:"複製專案摘要", copied:"已複製", attachNote:"如果你選擇了附件，請在郵件客戶端重新附上這些檔案。",
    id:"詢盤編號", direct:"也可以直接聯絡 Yusuf", projectTypes:["機器人自動化","機器視覺與檢測","自動取製樣 / 實驗室自動化","客製設備 / 產線整合","工業軟體 / 資料平台","流程自動化","其他"],
    budgets:["待評估","USD 10k 以下","USD 10k–50k","USD 50k–200k","USD 200k–500k","USD 500k 以上"],
    timelines:["待評估","1個月內","1–3個月","3–6個月","6–12個月","12個月以上"]
  },
  "en": {
    title:"Tell us about your project", intro:"Send site photos, drawings, an equipment list, or even an early-stage requirement. We will first assess feasibility, boundaries and the main engineering risks.",
    eyebrow:"PROJECT INQUIRY", basics:"Contact Details", project:"Project Requirements", files:"Project Files", company:"Company", name:"Contact Name", email:"Email", phone:"Phone / WhatsApp / WeChat", country:"Country / Region",
    type:"Project Type", budget:"Budget Range", timeline:"Target Timeline", contact:"Preferred Contact", description:"Describe the site, problem, target outcome and known constraints", upload:"Upload site photos / PDF / drawings / project files", uploadHint:"Up to 5 files; automatic email mode supports up to 4 MB total attachments. Large STEP/DWG files can be sent separately after the inquiry is created.",
    consent:"I agree that Zhuhai Xiaodu Intelligent Technology may use this information to contact me and assess the project.", submit:"Submit Project Inquiry", sending:"Submitting…", required:"Please complete the required fields and consent to contact.",
    success:"Inquiry created", emailed:"The project information has been sent to Yusuf automatically.", fallback:"Cloudflare email delivery is not enabled yet. Your inquiry ID has been created; use the button below to send the prepared email.",
    openEmail:"Open Email Client", copy:"Copy Project Summary", copied:"Copied", attachNote:"If you selected files, please attach them again in your email client.",
    id:"Inquiry ID", direct:"You can also contact Yusuf directly", projectTypes:["Robotic Automation","Machine Vision & Inspection","Automated Sampling / Laboratory Automation","Custom Equipment / Line Integration","Industrial Software / Data Platform","Workflow Automation","Other"],
    budgets:["To be assessed","Under USD 10k","USD 10k–50k","USD 50k–200k","USD 200k–500k","Above USD 500k"],
    timelines:["To be assessed","Within 1 month","1–3 months","3–6 months","6–12 months","More than 12 months"]
  },
  "ja": {
    title:"プロジェクトについてお聞かせください", intro:"産業オートメーションのご相談には、対象製品・材料、目標タクト、既存設備とインターフェース、現場、希望時期をお知らせください。写真、図面、設備リストから技術的な実現性、システム範囲、主なリスクを確認し、構成と納入条件をご相談します。",
    eyebrow:"PROJECT INQUIRY", basics:"基本情報", project:"プロジェクト要件", files:"プロジェクト資料", company:"会社名", name:"ご担当者", email:"メール", phone:"電話 / WhatsApp / WeChat", country:"国 / 地域",
    type:"プロジェクト種別", budget:"予算範囲", timeline:"希望時期", contact:"希望連絡方法", description:"現場、課題、目標、既知の制約をご記入ください", upload:"現場写真 / PDF / 図面 / 資料をアップロード", uploadHint:"最大5ファイル。自動メール時の添付合計は4MBまで。大きなSTEP/DWGファイルは問い合わせ作成後に別送できます。",
    consent:"珠海小度智能科技有限公司が本情報を使用して連絡し、プロジェクトを評価することに同意します。", submit:"プロジェクト相談を送信", sending:"送信中…", required:"必須項目と連絡への同意をご確認ください。",
    success:"問い合わせを作成しました", emailed:"プロジェクト情報は Yusuf に自動送信されました。", fallback:"Cloudflareのメール送信はまだ有効化されていません。問い合わせ番号は作成済みです。下のボタンからメールを送信してください。",
    openEmail:"メールを開く", copy:"プロジェクト概要をコピー", copied:"コピー済み", attachNote:"ファイルを選択した場合は、メールソフトで再度添付してください。",
    id:"問い合わせ番号", direct:"Yusuf へ直接ご連絡いただけます", projectTypes:["ロボット自動化","マシンビジョン・検査","自動サンプリング / ラボ自動化","専用設備 / ライン統合","産業ソフトウェア / データ基盤","業務フロー自動化","その他"],
    budgets:["要評価","USD 10k 未満","USD 10k–50k","USD 50k–200k","USD 200k–500k","USD 500k 以上"],
    timelines:["要評価","1か月以内","1–3か月","3–6か月","6–12か月","12か月以上"]
  },
  "es": {
    title:"Cuéntenos su proyecto", intro:"Puede enviar fotos de planta, planos, una lista de equipos o incluso un requisito aún inicial. Primero evaluaremos viabilidad, alcance y riesgos principales.",
    eyebrow:"PROJECT INQUIRY", basics:"Datos de contacto", project:"Requisitos del proyecto", files:"Archivos del proyecto", company:"Empresa", name:"Contacto", email:"Email", phone:"Teléfono / WhatsApp / WeChat", country:"País / Región",
    type:"Tipo de proyecto", budget:"Presupuesto", timeline:"Plazo objetivo", contact:"Contacto preferido", description:"Describa planta, problema, objetivo y restricciones conocidas", upload:"Subir fotos / PDF / planos / archivos", uploadHint:"Hasta 5 archivos; el modo de email automático admite hasta 4 MB en total. Los archivos STEP/DWG grandes pueden enviarse después.",
    consent:"Acepto que Zhuhai Xiaodu Intelligent Technology utilice esta información para contactarme y evaluar el proyecto.", submit:"Enviar consulta", sending:"Enviando…", required:"Complete los campos obligatorios y acepte el contacto.",
    success:"Consulta creada", emailed:"La información del proyecto se ha enviado automáticamente a Yusuf.", fallback:"El envío de correo de Cloudflare aún no está habilitado. Su ID ya fue creado; use el botón para enviar el correo preparado.",
    openEmail:"Abrir correo", copy:"Copiar resumen", copied:"Copiado", attachNote:"Si seleccionó archivos, vuelva a adjuntarlos en su cliente de correo.",
    id:"ID de consulta", direct:"También puede contactar directamente con Yusuf", projectTypes:["Automatización robótica","Visión artificial e inspección","Muestreo / laboratorio automatizado","Equipos especiales / integración de línea","Software industrial / plataforma de datos","Automatización de flujos","Otro"],
    budgets:["Por evaluar","Menos de USD 10k","USD 10k–50k","USD 50k–200k","USD 200k–500k","Más de USD 500k"],
    timelines:["Por evaluar","Dentro de 1 mes","1–3 meses","3–6 meses","6–12 meses","Más de 12 meses"]
  },
  "pt": {
    title:"Conte-nos sobre seu projeto", intro:"Envie fotos da planta, desenhos, lista de equipamentos ou até um requisito ainda inicial. Primeiro avaliamos viabilidade, limites e principais riscos.",
    eyebrow:"PROJECT INQUIRY", basics:"Dados de contato", project:"Requisitos do projeto", files:"Arquivos do projeto", company:"Empresa", name:"Contato", email:"Email", phone:"Telefone / WhatsApp / WeChat", country:"País / Região",
    type:"Tipo de projeto", budget:"Faixa de orçamento", timeline:"Prazo desejado", contact:"Contato preferido", description:"Descreva a planta, problema, objetivo e restrições conhecidas", upload:"Enviar fotos / PDF / desenhos / arquivos", uploadHint:"Até 5 arquivos; o modo de email automático aceita até 4 MB no total. Arquivos STEP/DWG grandes podem ser enviados depois.",
    consent:"Concordo que a Zhuhai Xiaodu Intelligent Technology use estas informações para entrar em contato e avaliar o projeto.", submit:"Enviar consulta", sending:"Enviando…", required:"Preencha os campos obrigatórios e aceite o contato.",
    success:"Consulta criada", emailed:"As informações do projeto foram enviadas automaticamente para Yusuf.", fallback:"O envio de email pelo Cloudflare ainda não está habilitado. Seu ID já foi criado; use o botão abaixo para enviar o email preparado.",
    openEmail:"Abrir email", copy:"Copiar resumo", copied:"Copiado", attachNote:"Se selecionou arquivos, anexe-os novamente no cliente de email.",
    id:"ID da consulta", direct:"Você também pode falar diretamente com Yusuf", projectTypes:["Automação robótica","Visão computacional e inspeção","Amostragem / laboratório automatizado","Equipamentos especiais / integração de linha","Software industrial / plataforma de dados","Automação de fluxo","Outro"],
    budgets:["A avaliar","Abaixo de USD 10k","USD 10k–50k","USD 50k–200k","USD 200k–500k","Acima de USD 500k"],
    timelines:["A avaliar","Dentro de 1 mês","1–3 meses","3–6 meses","6–12 meses","Mais de 12 meses"]
  },
  "ru": {
    title:"Расскажите о вашем проекте", intro:"Можно прислать фото площадки, чертежи, список оборудования или даже предварительные требования. Сначала мы оценим реализуемость, границы и основные риски.",
    eyebrow:"PROJECT INQUIRY", basics:"Контактные данные", project:"Требования проекта", files:"Файлы проекта", company:"Компания", name:"Контактное лицо", email:"Email", phone:"Телефон / WhatsApp / WeChat", country:"Страна / Регион",
    type:"Тип проекта", budget:"Бюджет", timeline:"Желаемый срок", contact:"Предпочтительный канал", description:"Опишите площадку, проблему, цель и известные ограничения", upload:"Загрузить фото / PDF / чертежи / файлы", uploadHint:"До 5 файлов; в режиме автоматической почты общий размер вложений до 4 МБ. Большие STEP/DWG можно отправить отдельно.",
    consent:"Я согласен, что Zhuhai Xiaodu Intelligent Technology использует эти данные для связи со мной и оценки проекта.", submit:"Отправить запрос", sending:"Отправка…", required:"Заполните обязательные поля и подтвердите согласие на связь.",
    success:"Запрос создан", emailed:"Информация по проекту автоматически отправлена Yusuf.", fallback:"Отправка почты Cloudflare пока не включена. Номер запроса создан; используйте кнопку ниже для отправки подготовленного письма.",
    openEmail:"Открыть почту", copy:"Копировать описание", copied:"Скопировано", attachNote:"Если вы выбрали файлы, приложите их повторно в почтовом клиенте.",
    id:"Номер запроса", direct:"Также можно связаться с Yusuf напрямую", projectTypes:["Роботизация","Машинное зрение и контроль","Автоотбор проб / лабораторная автоматизация","Спецоборудование / интеграция линий","Промышленное ПО / платформа данных","Автоматизация процессов","Другое"],
    budgets:["Оценить позже","До USD 10k","USD 10k–50k","USD 50k–200k","USD 200k–500k","Свыше USD 500k"],
    timelines:["Оценить позже","До 1 месяца","1–3 месяца","3–6 месяцев","6–12 месяцев","Более 12 месяцев"]
  }
};

const DETAIL_UI = {
  "zh-cn": {
    industriesTitle:"行业应用", industriesIntro:"面向制造、矿业与散料、实验室、物流仓储和流程工业，查看工业自动化方案如何结合机器人、视觉、取制样、控制与数据系统，并对照对应项目场景和交付边界。", industryLabel:"行业解决方案", industryCases:"相关行业项目", industrySolutions:"推荐解决方案", industryNames:{mining:"矿业与大宗物料",manufacturing:"精密制造",laboratory:"实验室自动化",logistics:"物流与仓储",heavy:"流程与重工业"},
        challenge:"客户场景与核心问题", architecture:"系统方案", scope:"主要系统组成", acceptance:"验收关注点",
    deliverables:"客户最终拿到什么", fit:"适合什么样的项目", casesTitle:"项目范围示例", casesIntro:"通过示意场景了解工业自动化系统可能的组成、接口边界、验收关注点和交付规划；这些页面不是客户案例或已完成项目证明。", scenarioPrefix:"示意场景", scenarioLabel:"项目范围示例", caseMetaIntro:"示意项目范围；不是客户案例或已完成交付记录。", caseDisclosure:"以下内容是基于常见工业自动化需求编写的示意项目范围，用于说明可能的系统设计方向；不是特定客户项目、已完成交付、客户结果或业绩证明。配图为图库示意照片。",
    solutionsTitle:"工业自动化解决方案", solutionsIntro:"面向制造、矿业、实验室与物流现场提供工业自动化系统集成，覆盖机器人、机器视觉、自动取制样、专用设备、控制和工业软件。依据工艺节拍、现有设备接口与验收要求明确方案范围。",
    projectFacts:"项目概览", market:"市场 / 行业", application:"应用场景", deliveryModel:"交付模式", turnkey:"定制工程 + 系统集成",
    keyPoints:["功能和节拍按约定工况验证","异常、联锁和恢复逻辑必须可测试","设备接口与数据记录可追溯","FAT / SAT、培训和技术资料完整交付"],
    clientGets:["完整方案与接口边界","机械 / 电气 / 控制 / 软件协同交付","出厂测试与现场验收支持","技术文档、培训与后续运维接口"],
    faqTitle:"常见项目问题",
    faqs:[
      ["没有完整技术规格书，可以先沟通吗？","可以。现场照片、视频、现有设备清单、目标节拍和主要痛点就足以开始第一轮技术判断。"],
      ["海外项目怎么做前期沟通？","通常先远程澄清需求和接口，再确认方案、交付边界、FAT / SAT 和现场支持方式。"],
      ["能否对接客户现有 PLC、设备或业务系统？","可以，前提是前期明确通讯协议、信号表、数据接口和责任边界。"],
      ["如何减少项目后期扯皮？","在设计前把输入输出、异常工况、验收标准、交付资料和变更机制写清楚。"]
    ]
  },
  "zh-tw": {
    industriesTitle:"產業應用", industriesIntro:"面向製造、礦業與散裝物料、實驗室、物流倉儲及流程工業，查看工業自動化方案如何結合機器人、視覺、取製樣、控制與資料系統，並對照專案場景和交付邊界。", industryLabel:"產業解決方案", industryCases:"相關產業專案", industrySolutions:"推薦解決方案", industryNames:{mining:"礦業與大宗物料",manufacturing:"精密製造",laboratory:"實驗室自動化",logistics:"物流與倉儲",heavy:"流程與重工業"},
        challenge:"客戶場景與核心問題", architecture:"系統方案", scope:"主要系統組成", acceptance:"驗收關注點",
    deliverables:"客戶最終拿到什麼", fit:"適合什麼樣的專案", casesTitle:"專案範圍示例", casesIntro:"透過示意情境了解工業自動化系統可能的組成、介面邊界、驗收重點與交付規劃；這些頁面不是客戶案例或已完成專案的證明。", scenarioPrefix:"示意情境", scenarioLabel:"專案範圍示例", caseMetaIntro:"示意專案範圍；不是客戶案例或已完成交付紀錄。", caseDisclosure:"以下內容是根據常見工業自動化需求撰寫的示意專案範圍，用於說明可能的系統設計方向；不是特定客戶專案、已完成交付、客戶成果或業績證明。配圖為圖庫示意照片。",
    solutionsTitle:"解決方案中心", solutionsIntro:"面向製造、礦業、實驗室與物流現場，提供機器人自動化、機器視覺、自動取製樣、專用設備、控制及工業軟體整合。依製程、節拍、既有設備介面與驗收要求界定系統範圍。",
    projectFacts:"專案概覽", market:"市場 / 產業", application:"應用場景", deliveryModel:"交付模式", turnkey:"客製工程 + 系統整合",
    keyPoints:["功能與節拍依約定工況驗證","異常、聯鎖與恢復邏輯必須可測試","設備介面與資料紀錄可追溯","FAT / SAT、培訓與技術資料完整交付"],
    clientGets:["完整方案與介面邊界","機械 / 電氣 / 控制 / 軟體協同交付","出廠測試與現場驗收支援","技術文件、培訓與後續運維介面"],
    faqTitle:"常見專案問題",
    faqs:[
      ["沒有完整技術規格書，可以先溝通嗎？","可以。現場照片、影片、既有設備清單、目標節拍與主要痛點就足以開始第一輪技術判斷。"],
      ["海外專案怎麼做前期溝通？","通常先遠端澄清需求與介面，再確認方案、交付邊界、FAT / SAT 與現場支援方式。"],
      ["能否對接客戶既有 PLC、設備或業務系統？","可以，前提是前期明確通訊協議、信號表、資料介面與責任邊界。"],
      ["如何減少專案後期爭議？","在設計前把輸入輸出、異常工況、驗收標準、交付資料與變更機制寫清楚。"]
    ]
  },
  "en": {
    industriesTitle:"Industries We Serve", industriesIntro:"See how automation, vision, controls and software are combined for specific industrial environments.", industryLabel:"Industry Solution", industryCases:"Relevant Project Cases", industrySolutions:"Recommended Solutions", industryNames:{mining:"Mining & Bulk Materials",manufacturing:"Precision Manufacturing",laboratory:"Laboratory Automation",logistics:"Logistics & Warehousing",heavy:"Process & Heavy Industry"},
        challenge:"Customer Situation & Core Problem", architecture:"System Approach", scope:"Main System Scope", acceptance:"Acceptance Focus",
    deliverables:"What the Customer Receives", fit:"Where This Approach Fits", casesTitle:"Illustrative Project Scenarios", casesIntro:"Explore possible industrial automation system scopes, interfaces, acceptance points and delivery plans. These scenarios are not client case studies or evidence of completed projects.", scenarioPrefix:"Illustrative Scenario", scenarioLabel:"Illustrative scope example", caseMetaIntro:"Illustrative scope scenario; not a client case study or completed delivery record.", caseDisclosure:"These scenarios illustrate possible system scopes based on common industrial automation requirements. They are not specific client projects, completed deliveries, customer results or performance claims. Images are stock illustrations.",
    solutionsTitle:"Industrial Automation System Integrator in China", solutionsIntro:"Zhuhai-based Xiaodu plans industrial automation systems in China, integrating robotics, machine vision, automated sampling, controls and software around defined production requirements.",
    projectFacts:"Project Overview", market:"Market / Industry", application:"Application", deliveryModel:"Delivery Model", turnkey:"Custom Engineering + System Integration",
    keyPoints:["Functions and cycle time verified under agreed operating conditions","Abnormal conditions, interlocks and recovery logic must be testable","Equipment interfaces and critical records remain traceable","FAT / SAT, training and technical documentation are delivered as part of the project"],
    clientGets:["Defined solution architecture and interface boundaries","Coordinated mechanical, electrical, controls and software delivery","Factory testing and site acceptance support","Technical documentation, training and maintainable service interfaces"],
    faqTitle:"Common Project Questions",
    faqs:[
      ["Can we start without a complete technical specification?","Yes. Site photos, videos, an equipment list, target cycle time and the main pain points are enough for an initial engineering assessment."],
      ["How do you handle early-stage communication for overseas projects?","We normally clarify requirements and interfaces remotely first, then agree the solution, delivery boundaries, FAT / SAT and site-support model."],
      ["Can you integrate with our existing PLCs, machines or business systems?","Yes, provided communication protocols, signal lists, data interfaces and ownership boundaries are defined early."],
      ["How do you reduce disputes late in the project?","Inputs, outputs, abnormal conditions, acceptance criteria, deliverables and change control are documented before detailed design."]
    ]
  },
  "ja": {
    industriesTitle:"対応業界", industriesIntro:"製造、鉱業・バルク材、研究所、物流・倉庫、プロセス産業向けに、ロボット、画像検査、自動サンプリング、制御、データシステムの組み合わせを用途別に紹介します。対象工程や設備連携、検収範囲もご確認いただけます。", industryLabel:"業界ソリューション", industryCases:"関連プロジェクト", industrySolutions:"推奨ソリューション", industryNames:{mining:"鉱業・バルク材",manufacturing:"精密製造の自動化",laboratory:"ラボ自動化",logistics:"物流・倉庫",heavy:"プロセス・重工業"},
        challenge:"顧客現場と主要課題", architecture:"システムアプローチ", scope:"主なシステム構成", acceptance:"検収の重点",
    deliverables:"お客様に納入するもの", fit:"適したプロジェクト", casesTitle:"プロジェクト設計例", casesIntro:"産業オートメーションで想定されるシステム構成、接続範囲、検収項目、納入計画を例示します。特定の顧客事例や完了したプロジェクトの証明ではありません。", scenarioPrefix:"設計例", scenarioLabel:"想定シナリオ", caseMetaIntro:"想定するシステム範囲の例です。顧客事例や納入実績ではありません。", caseDisclosure:"以下は一般的な産業オートメーション要件に基づくシステム範囲の例であり、特定の顧客案件、完了した納入、顧客成果、性能実績を示すものではありません。写真はストック素材です。",
    solutionsTitle:"ソリューションセンター", solutionsIntro:"製造、鉱業、研究所、物流の現場に、ロボット自動化、画像検査、自動サンプリング、専用設備、制御、産業ソフトウェアを組み合わせます。工程、タクト、既存設備の接続、検収条件に基づいてシステム範囲を定義します。",
    projectFacts:"プロジェクト概要", market:"市場 / 業界", application:"用途", deliveryModel:"納入方式", turnkey:"カスタム設計 + システム統合",
    keyPoints:["合意した稼働条件で機能とタクトを検証","異常、インターロック、復帰ロジックを試験可能にする","設備インターフェースと重要記録を追跡可能にする","FAT / SAT、教育、技術資料をプロジェクト成果物として納入"],
    clientGets:["明確なシステム構成とインターフェース境界","機械・電気・制御・ソフトウェアの一体納入","出荷前試験と現地検収支援","技術資料、教育、保守可能なサービスインターフェース"],
    faqTitle:"よくあるご質問",
    faqs:[
      ["完全な仕様書がなくても相談できますか？","はい。現場写真、動画、既存設備リスト、目標タクト、主な課題があれば初期技術検討を開始できます。"],
      ["海外案件の初期打合せはどう進めますか？","通常は遠隔で要件とインターフェースを整理し、その後に方案、納入範囲、FAT / SAT、現地支援方法を確定します。"],
      ["既存 PLC、設備、業務システムと接続できますか？","可能です。通信プロトコル、信号表、データインターフェース、責任分界を早期に明確にすることが前提です。"],
      ["後工程での認識違いを減らすには？","詳細設計前に入出力、異常条件、検収基準、成果物、変更管理を文書化します。"]
    ]
  },
  "es": {
    industriesTitle:"Industrias que atendemos", industriesIntro:"Vea cómo combinamos automatización, visión, control y software para entornos industriales específicos.", industryLabel:"Solución por industria", industryCases:"Proyectos relacionados", industrySolutions:"Soluciones recomendadas", industryNames:{mining:"Minería y materiales a granel",manufacturing:"Manufactura de precisión",laboratory:"Automatización de laboratorio",logistics:"Logística y almacenes",heavy:"Industria de proceso y pesada"},
        challenge:"Situación del cliente y problema principal", architecture:"Enfoque del sistema", scope:"Alcance principal del sistema", acceptance:"Puntos de aceptación",
    deliverables:"Qué recibe el cliente", fit:"Dónde encaja este enfoque", casesTitle:"Escenarios ilustrativos de proyectos", casesIntro:"Consulte ejemplos de alcance, interfaces, aceptación y planificación de sistemas de automatización industrial. No son casos de clientes ni pruebas de proyectos completados.", scenarioPrefix:"Escenario ilustrativo", scenarioLabel:"Ejemplo de alcance ilustrativo", caseMetaIntro:"Escenario de alcance ilustrativo; no es un caso de cliente ni una entrega completada.", caseDisclosure:"Estos escenarios ilustran posibles alcances de sistemas a partir de necesidades habituales de automatización industrial. No representan proyectos de clientes, entregas completadas, resultados de clientes ni afirmaciones de rendimiento. Las imágenes son fotografías de archivo.",
    solutionsTitle:"Centro de soluciones", solutionsIntro:"Robótica, visión, equipos de automatización, control y software diseñados como un único sistema industrial entregable.",
    projectFacts:"Resumen del proyecto", market:"Mercado / Industria", application:"Aplicación", deliveryModel:"Modelo de entrega", turnkey:"Ingeniería a medida + Integración de sistemas",
    keyPoints:["Funciones y tiempo de ciclo verificados bajo condiciones acordadas","Las anomalías, interbloqueos y recuperación deben ser verificables","Interfaces de equipos y registros críticos trazables","FAT / SAT, formación y documentación técnica incluidos en la entrega"],
    clientGets:["Arquitectura definida y límites claros de interfaces","Entrega coordinada de mecánica, electricidad, control y software","Pruebas de fábrica y soporte para aceptación en planta","Documentación, formación e interfaces mantenibles"],
    faqTitle:"Preguntas frecuentes",
    faqs:[
      ["¿Podemos empezar sin una especificación técnica completa?","Sí. Fotos, vídeos, lista de equipos, ciclo objetivo y principales problemas son suficientes para una primera evaluación."],
      ["¿Cómo gestionan la comunicación inicial en proyectos internacionales?","Primero aclaramos requisitos e interfaces a distancia y después acordamos solución, límites de entrega, FAT / SAT y soporte en planta."],
      ["¿Pueden integrarse con nuestros PLC, máquinas o sistemas existentes?","Sí, siempre que protocolos, listas de señales, interfaces de datos y responsabilidades se definan desde el principio."],
      ["¿Cómo reducen conflictos al final del proyecto?","Documentamos entradas, salidas, condiciones anómalas, criterios de aceptación, entregables y control de cambios antes del diseño detallado."]
    ]
  },
  "pt": {
    industriesTitle:"Indústrias atendidas", industriesIntro:"Veja como combinamos automação, visão, controle e software para ambientes industriais específicos.", industryLabel:"Solução por indústria", industryCases:"Projetos relacionados", industrySolutions:"Soluções recomendadas", industryNames:{mining:"Mineração e materiais a granel",manufacturing:"Manufatura de precisão",laboratory:"Automação de laboratório",logistics:"Logística e armazenagem",heavy:"Indústria de processo e pesada"},
        challenge:"Situação do cliente e problema principal", architecture:"Abordagem do sistema", scope:"Escopo principal do sistema", acceptance:"Foco de aceitação",
    deliverables:"O que o cliente recebe", fit:"Onde esta abordagem se aplica", casesTitle:"Cenários ilustrativos de projetos", casesIntro:"Veja exemplos de escopo, interfaces, aceitação e planejamento de sistemas de automação industrial. Não são casos de clientes nem provas de projetos concluídos.", scenarioPrefix:"Cenário ilustrativo", scenarioLabel:"Exemplo ilustrativo de escopo", caseMetaIntro:"Cenário ilustrativo de escopo; não é um caso de cliente nem um registro de entrega concluída.", caseDisclosure:"Estes cenários ilustram possíveis escopos de sistemas com base em necessidades comuns de automação industrial. Não representam projetos de clientes, entregas concluídas, resultados de clientes nem alegações de desempenho. As imagens são fotos de banco ilustrativas.",
    solutionsTitle:"Centro de soluções", solutionsIntro:"Robótica, visão, equipamentos de automação, controle e software projetados como um único sistema industrial entregável.",
    projectFacts:"Visão geral do projeto", market:"Mercado / Indústria", application:"Aplicação", deliveryModel:"Modelo de entrega", turnkey:"Engenharia personalizada + Integração de sistemas",
    keyPoints:["Funções e tempo de ciclo verificados nas condições acordadas","Falhas, intertravamentos e lógica de recuperação devem ser testáveis","Interfaces e registros críticos devem ser rastreáveis","FAT / SAT, treinamento e documentação técnica fazem parte da entrega"],
    clientGets:["Arquitetura definida e limites claros de interface","Entrega coordenada de mecânica, elétrica, controle e software","Testes de fábrica e suporte à aceitação em campo","Documentação, treinamento e interfaces de manutenção"],
    faqTitle:"Perguntas frequentes",
    faqs:[
      ["Podemos começar sem uma especificação técnica completa?","Sim. Fotos, vídeos, lista de equipamentos, ciclo desejado e principais problemas já permitem uma avaliação inicial."],
      ["Como funciona a comunicação inicial em projetos internacionais?","Primeiro alinhamos requisitos e interfaces remotamente e depois confirmamos solução, limites de entrega, FAT / SAT e suporte em campo."],
      ["Vocês integram com nossos PLCs, máquinas ou sistemas existentes?","Sim, desde que protocolos, listas de sinais, interfaces de dados e responsabilidades sejam definidos cedo."],
      ["Como reduzir conflitos no final do projeto?","Entradas, saídas, condições anormais, critérios de aceitação, entregáveis e controle de mudanças são documentados antes do projeto detalhado."]
    ]
  },
  "ru": {
    industriesTitle:"Отрасли", industriesIntro:"Посмотрите, как мы объединяем автоматизацию, машинное зрение, управление и ПО для конкретных промышленных условий.", industryLabel:"Отраслевое решение", industryCases:"Связанные проекты", industrySolutions:"Рекомендуемые решения", industryNames:{mining:"Горная отрасль и сыпучие материалы",manufacturing:"Точное производство",laboratory:"Лабораторная автоматизация",logistics:"Логистика и склады",heavy:"Процессные и тяжёлые отрасли"},
        challenge:"Ситуация заказчика и ключевая проблема", architecture:"Системный подход", scope:"Основной состав системы", acceptance:"Критерии приёмки",
    deliverables:"Что получает заказчик", fit:"Для каких проектов подходит", casesTitle:"Иллюстративные сценарии проектов", casesIntro:"Примеры возможного состава систем промышленной автоматизации, интерфейсов, критериев приёмки и планирования поставки. Это не клиентские кейсы и не подтверждение завершённых проектов.", scenarioPrefix:"Пример сценария", scenarioLabel:"Иллюстративный пример объёма", caseMetaIntro:"Иллюстративный сценарий; не клиентский кейс и не запись о выполненной поставке.", caseDisclosure:"Эти сценарии иллюстрируют возможный состав систем на основе типовых задач промышленной автоматизации. Они не являются конкретными проектами клиентов, завершёнными поставками, результатами клиентов или заявлениями о производительности. Использованы стоковые иллюстрации.",
    solutionsTitle:"Центр решений", solutionsIntro:"Роботизация, машинное зрение, автоматизированное оборудование, управление и ПО как единая поставляемая промышленная система.",
    projectFacts:"Обзор проекта", market:"Рынок / Отрасль", application:"Применение", deliveryModel:"Модель поставки", turnkey:"Индивидуальный инжиниринг + Системная интеграция",
    keyPoints:["Функции и такт проверяются в согласованных режимах","Аварийные режимы, блокировки и восстановление должны быть тестируемыми","Интерфейсы оборудования и критические записи должны быть прослеживаемыми","FAT / SAT, обучение и техническая документация входят в комплект поставки"],
    clientGets:["Определённая архитектура и границы интерфейсов","Скоординированная поставка механики, электрики, управления и ПО","Заводские испытания и поддержка приёмки на площадке","Техническая документация, обучение и обслуживаемые интерфейсы"],
    faqTitle:"Частые вопросы",
    faqs:[
      ["Можно начать без полного технического задания?","Да. Фото, видео, перечень оборудования, целевой такт и основные проблемы достаточны для первичной инженерной оценки."],
      ["Как организуется ранняя коммуникация по зарубежным проектам?","Сначала удалённо уточняем требования и интерфейсы, затем согласуем решение, границы поставки, FAT / SAT и поддержку на площадке."],
      ["Можно интегрироваться с нашими PLC, оборудованием и ИТ-системами?","Да, если заранее определены протоколы, таблицы сигналов, интерфейсы данных и зоны ответственности."],
      ["Как снизить споры на поздних стадиях проекта?","До детального проектирования фиксируются входы, выходы, нештатные режимы, критерии приёмки, комплект поставки и порядок изменений."]
    ]
  }
};

function esc(value="") {
  return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]));
}

function get(obj, path) {
  return path.split(".").reduce((acc,key) => acc && acc[key], obj);
}

async function loadDict(env, lang) {
  const asset = LANGS[lang]?.asset || "en";
  const url = new URL("/i18n/" + asset + ".json", BASE);
  const res = await env.ASSETS.fetch(url);
  if (!res.ok) throw new Error("translation unavailable");
  return res.json();
}

function languageOptions(current, availableLanguages = Object.keys(LANGS)) {
  return availableLanguages.map(key => [key, LANGS[key]]).map(([key,value]) =>
    `<option value="${key}" ${key===current?"selected":""}>${esc(value.label)}</option>`
  ).join("");
}

function alternates(path, availableLanguages = Object.keys(LANGS)) {
  const items = availableLanguages.map(lang =>
    `<link rel="alternate" hreflang="${LANGS[lang].asset}" href="${BASE}/${lang}/${path}">`
  ).join("");
  return items + `<link rel="alternate" hreflang="x-default" href="${BASE}/en/${path}">`;
}

function breadcrumbJsonLd(lang, items) {
  return {
    "@context":"https://schema.org",
    "@type":"BreadcrumbList",
    "itemListElement": items.map((item,index)=>({
      "@type":"ListItem",
      "position":index+1,
      "name":item.name,
      "item":BASE + item.path
    }))
  };
}

function faqJsonLd(du) {
  return {
    "@context":"https://schema.org",
    "@type":"FAQPage",
    "mainEntity":du.faqs.map(([q,a])=>({
      "@type":"Question",
      "name":q,
      "acceptedAnswer":{"@type":"Answer","text":a}
    }))
  };
}

function organizationJsonLd() {
  const languages=Object.values(LANGS).map(value=>value.asset);
  const contactPoint=(email)=>({
    "@type":"ContactPoint",
    "name":"Yusuf",
    "telephone":"+86 13242694270",
    "email":email,
    "contactType":"sales",
    "availableLanguage":languages,
    "areaServed":"Worldwide"
  });
  return {
    "@type":"Organization",
    "@id":BASE + "/#organization",
    "name":"Zhuhai Xiaodu Intelligent Technology Co., Ltd.",
    "legalName":"Zhuhai Xiaodu Intelligent Technology Co., Ltd.",
    "alternateName":"珠海小度智能科技有限公司",
    "url":BASE + "/",
    "sameAs":["https://www.youtube.com/@XiaoduAutomation"],
    "email":"abd.yusuf.ibrahim.mustafa@gmail.com",
    "telephone":"+86 13242694270",
    "address":{"@type":"PostalAddress","addressLocality":"Zhuhai","addressRegion":"Guangdong","addressCountry":"CN"},
    "areaServed":"Worldwide",
    "contactPoint":[contactPoint("contact@xiaodu.tech"), contactPoint("abd.yusuf.ibrahim.mustafa@gmail.com")]
  };
}

function sitePageJsonLd(lang, title, description, canonical) {
  const websiteId=BASE + "/#website";
  const organizationId=BASE + "/#organization";
  return JSON.stringify({
    "@context":"https://schema.org",
    "@graph":[
      organizationJsonLd(),
      {
        "@type":"WebSite",
        "@id":websiteId,
        "url":BASE + "/",
        "name":"Zhuhai Xiaodu Intelligent Technology",
        "alternateName":"珠海小度智能科技有限公司",
        "publisher":{"@id":organizationId},
        "inLanguage":Object.values(LANGS).map(value=>value.asset)
      },
      {
        "@type":"WebPage",
        "@id":canonical + "#webpage",
        "url":canonical,
        "name":title,
        "description":description,
        "inLanguage":LANGS[lang].asset,
        "isPartOf":{"@id":websiteId},
        "about":{"@id":organizationId}
      }
    ]
  });
}

function header(lang, ui, dict, availableLanguages = Object.keys(LANGS)) {
  const du=DETAIL_UI[lang];
  return `
  <header class="site-header">
    <div class="header-top"><div class="shell header-top-inner"><span>${esc(ui.global)}</span><div class="header-contact"><a href="tel:+8613242694270">Yusuf · ${esc(ui.phoneLabel)}: +86 13242694270</a><a href="mailto:abd.yusuf.ibrahim.mustafa@gmail.com">${esc(ui.emailLabel)}: abd.yusuf.ibrahim.mustafa@gmail.com</a></div></div></div>
    <div class="shell nav-shell detail-nav-shell">
      <a class="brand" href="/${lang}/"><span class="brand-mark">XD</span><span class="brand-copy"><strong>${esc(dict.companyName)}</strong><small>Zhuhai Xiaodu Intelligent Technology Co., Ltd.</small></span></a>
      <button class="menu-toggle" type="button" aria-label="${esc(dict.nav.menu)}" aria-expanded="false" aria-controls="detail-nav" data-menu-toggle><span></span><span></span><span></span></button>
      <nav class="detail-nav" id="detail-nav" data-nav><a href="/${lang}/solutions/ai-sop/">AI-SOP</a><a href="/${lang}/solutions/">${esc(ui.solutions)}</a><a href="/${lang}/cases/">${esc(ui.cases)}</a><a href="/${lang}/industries/">${esc(du.industriesTitle)}</a><a href="/${lang}/#about">${esc(ui.about)}</a><a href="/${lang}/contact/">${esc(ui.contact)}</a></nav>
      <div class="nav-actions"><label class="language-picker"><span aria-hidden="true">🌐</span><select data-language aria-label="${esc(dict.nav.language)}">${languageOptions(lang,availableLanguages)}</select></label><a class="header-cta" href="/${lang}/contact/">${esc(ui.contact)}</a></div>
    </div>
  </header>`;
}

function contact(lang, ui) {
  return `
  <section class="contact-section" id="contact">
    <div class="shell contact-layout">
      <div class="contact-main"><span class="eyebrow light">${esc(ui.discuss)}</span><h2>${esc(ui.ctaTitle)}</h2><p>${esc(ui.ctaText)}</p><div class="contact-actions"><a class="btn btn-light" href="/${lang}/contact/">${esc(ui.contact)}</a><a class="btn btn-outline-light" href="tel:+8613242694270">${esc(ui.contactYusuf)}</a></div></div>
      <aside class="contact-person"><span class="contact-label">Business Contact</span><strong>Yusuf</strong><a href="tel:+8613242694270">${esc(ui.phoneLabel)}: +86 13242694270</a><a href="mailto:abd.yusuf.ibrahim.mustafa@gmail.com">${esc(ui.emailLabel)}: abd.yusuf.ibrahim.mustafa@gmail.com</a></aside>
    </div>
  </section>`;
}

function compactSearchDescription(value, limit = 160) {
  const text = String(value ?? "").replace(/\s+/gu, " ").trim();
  const characters = Array.from(text);
  if (characters.length <= limit) return text;

  const head = characters.slice(0, limit - 1).join("");
  const sentenceEnds = [...head.matchAll(/(?:[。！？]|[.!?](?=\s|$))/gu)].map((match) => match.index + match[0].length);
  const sentenceEnd = sentenceEnds[sentenceEnds.length - 1] ?? 0;
  const wordEnd = head.lastIndexOf(" ");
  const cutAt = sentenceEnd >= 80 ? sentenceEnd : wordEnd >= 80 ? wordEnd : limit - 1;
  return `${characters.slice(0, cutAt).join("").trimEnd().replace(/[\s,;:—–-]+$/u, "")}…`;
}

function shellPage({lang, title, description, canonicalPath, body, dict, ui, schema, image = SOLUTIONS[0].image, availableLanguages = Object.keys(LANGS)}) {
  const searchDescription = compactSearchDescription(description);
  const canonical = `${BASE}/${lang}/${canonicalPath}`;
  const brandSuffix = " | Zhuhai Xiaodu";
  const titleLimit = 70 - brandSuffix.length;
  let seoTitleCore = String(title).trim();
  if (seoTitleCore.length > titleLimit) {
    seoTitleCore = seoTitleCore.slice(0, titleLimit + 1).replace(/\s+\S*$/, "").trim();
  }
  const seoTitle = `${seoTitleCore}${brandSuffix}`;
  return `<!doctype html>
<html lang="${esc(LANGS[lang].asset)}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<title>${esc(seoTitle)}</title>
<meta name="description" content="${esc(searchDescription)}">
<link rel="canonical" href="${canonical}">
${alternates(canonicalPath,availableLanguages)}
<meta property="og:site_name" content="Zhuhai Xiaodu Intelligent Technology"><meta property="og:type" content="website"><meta property="og:title" content="${esc(seoTitle)}"><meta property="og:description" content="${esc(searchDescription)}"><meta property="og:url" content="${canonical}"><meta property="og:locale" content="${esc(LANGS[lang].asset)}">
${image ? `<meta property="og:image" content="${esc(image)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${esc(image)}">` : `<meta name="twitter:card" content="summary">`}
<link rel="stylesheet" href="/styles.css">
<script type="application/ld+json">${sitePageJsonLd(lang,title,searchDescription,canonical)}</script>
${schema ? (Array.isArray(schema) ? schema : [schema]).map(x=>`<script type="application/ld+json">${JSON.stringify(x)}</script>`).join("") : ""}
</head>
<body class="detail-page">
${header(lang,ui,dict,availableLanguages)}
<main>${body}</main>
${contact(lang,ui)}
<footer class="site-footer"><div class="shell footer-layout"><div><strong>${esc(dict.companyName)}</strong><small>Zhuhai Xiaodu Intelligent Technology Co., Ltd.</small><a href="https://www.youtube.com/@XiaoduAutomation" target="_blank" rel="noopener noreferrer">YouTube</a></div><div class="footer-contact"><span>Yusuf</span><a href="tel:+8613242694270">${esc(ui.phoneLabel)}: +86 13242694270</a><a href="mailto:contact@xiaodu.tech">${esc(ui.businessEmailLabel)}: contact@xiaodu.tech</a><a href="mailto:abd.yusuf.ibrahim.mustafa@gmail.com">${esc(ui.emailLabel)}: abd.yusuf.ibrahim.mustafa@gmail.com</a></div><p>© 2026 Zhuhai Xiaodu Intelligent Technology Co., Ltd.</p></div></footer>
<script src="/app.js" defer></script>
</body></html>`;
}

function processCards(dict) {
  return ["1","2","3","4","5"].map(id => `<article><span>0${id}</span><strong>${esc(dict.process[id].title)}</strong><p>${esc(dict.process[id].text)}</p></article>`).join("");
}

const RELATED_LABEL = {
  "zh-cn": "相关页面",
  "zh-tw": "相關頁面",
  en: "Related pages",
  ja: "関連ページ",
  es: "Páginas relacionadas",
  pt: "Páginas relacionadas",
  ru: "Связанные страницы"
};

const FAQ_LABEL = {
  "zh-cn": "常见问题",
  "zh-tw": "常見問題",
  en: "Common questions",
  ja: "よくある質問",
  es: "Preguntas frecuentes",
  pt: "Perguntas frequentes",
  ru: "Частые вопросы"
};

function topicLinks(lang, links) {
  return `<p class="topic-links">${links.map(link => `<a href="/${lang}/${link.path}">${esc(link.label)}</a>`).join("")}</p>`;
}

function readingSection(lang, key) {
  const reading = TOPIC_READINGS[key]?.[lang];
  if (!reading) return "";
  return `<section class="section detail-scope"><div class="shell"><div class="section-head"><div><span class="eyebrow">${esc(reading.eyebrow)}</span><h2>${esc(reading.title)}</h2></div><p>${esc(reading.text)}</p></div>${topicLinks(lang, reading.links)}</div></section>`;
}

function topicArticle(lang, page) {
  const sections = page.sections.map((section, index) => `<section class="guide-block"><span class="guide-number">0${index + 1}</span><h2>${esc(section.title)}</h2><p>${esc(section.body)}</p><ul>${section.points.map(point => `<li>${esc(point)}</li>`).join("")}</ul></section>`).join("");
  const links = page.links.map(link => `<li><a href="/${lang}/${link.path}">${esc(link.label)}</a></li>`).join("");
  return `<section class="section guide-content"><div class="shell guide-layout"><div class="guide-main">${sections}<section class="guide-note"><p>${esc(page.note)}</p></section></div><aside class="guide-sidebar"><h2>${esc(RELATED_LABEL[lang])}</h2><ul>${links}</ul><a class="btn btn-primary" href="/${lang}/contact/">${esc(UI[lang].contactYusuf)} →</a></aside></div></section>`;
}

function topicFaq(lang, page) {
  const faqs = page.faq.map(item => `<details><summary>${esc(item.question)}</summary><p>${esc(item.answer)}</p></details>`).join("");
  return `<section class="section faq-section"><div class="shell faq-layout"><div><span class="eyebrow">FAQ</span><h2>${esc(FAQ_LABEL[lang])}</h2></div><div class="faq-list">${faqs}</div></div></section>`;
}

function topicFaqSchema(page) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faq.map(item => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer }
    }))
  };
}

function linkedCards(lang, dict, refs) {
  const ui = UI[lang], du = DETAIL_UI[lang];
  return refs.map(ref => {
    if (ref.kind === "solution") {
      const item = SOLUTIONS.find(entry => entry.slug === ref.slug);
      return `<a class="case-card" href="/${lang}/solutions/${item.slug}/"><img src="${item.image}" alt="" loading="lazy"><div class="case-body"><span class="case-market">${esc(ui.solution)}</span><h3>${esc(dict.solution[item.id].title)}</h3><p>${esc(dict.solution[item.id].text)}</p></div></a>`;
    }
    if (ref.kind === "case") {
      const item = CASES.find(entry => entry.slug === ref.slug);
      return `<a class="case-card" href="/${lang}/cases/${item.slug}/"><img src="${item.image}" alt="" loading="lazy"><div class="case-body"><span class="case-market">${esc(du.scenarioLabel)}</span><h3>${esc(dict.case[item.id].title)}</h3><p>${esc(dict.case[item.id].text)}</p></div></a>`;
    }
    const item = INDUSTRIES.find(entry => entry.slug === ref.slug);
    const image = CASES.find(entry => entry.id === item.cases[0]).image;
    return `<a class="case-card" href="/${lang}/industries/${item.slug}/"><img src="${image}" alt="" loading="lazy"><div class="case-body"><span class="case-market">${esc(du.industryLabel)}</span><h3>${esc(du.industryNames[item.key])}</h3><p>${esc(dict.case[item.cases[0]].text)}</p></div></a>`;
  }).join("");
}

function topicCallout(lang) {
  const callout = TOPIC_CALLOUT[lang];
  return `<section class="section detail-scope"><div class="shell"><div class="section-head"><div><span class="eyebrow">${esc(callout.eyebrow)}</span><h2>${esc(callout.title)}</h2></div><p>${esc(callout.text)}</p></div>${topicLinks(lang, callout.links)}</div></section>`;
}

function workstationPage(lang, dict) {
  const page = WORKSTATION_PAGES[lang], ui = UI[lang];
  const cards = linkedCards(lang, dict, [
    { kind: "solution", slug: "robotic-automation" },
    { kind: "case", slug: "flexible-robotic-workstation" },
    { kind: "case", slug: "robot-machine-tending-inspection" },
    { kind: "industry", slug: "laboratory-automation" }
  ]);
  const body = `
  <section class="library-hero guide-hero"><div class="shell"><a class="breadcrumb" href="/${lang}/solutions/">← ${esc(ui.solutions)}</a><span class="eyebrow">${esc(page.eyebrow)}</span><h1>${esc(page.title)}</h1><p>${esc(page.intro)}</p></div></section>
  ${topicArticle(lang, page)}
  ${topicFaq(lang, page)}
  <section class="section cases-section"><div class="shell"><div class="section-head"><div><span class="eyebrow">${esc(RELATED_LABEL[lang])}</span><h2>${esc(ui.relatedSolutions)}</h2></div></div><div class="detail-related-grid">${cards}</div></div></section>`;
  const canonicalPath = `solutions/${WORKSTATION_SLUG}/`;
  const schema = [
    { "@context": "https://schema.org", "@type": "Service", name: page.title, description: page.description, provider: { "@type": "Organization", name: "Zhuhai Xiaodu Intelligent Technology Co., Ltd." }, areaServed: "Worldwide" },
    topicFaqSchema(page),
    breadcrumbJsonLd(lang, [
      { name: ui.home, path: `/${lang}/` },
      { name: ui.solutions, path: `/${lang}/solutions/` },
      { name: page.title, path: `/${lang}/${canonicalPath}` }
    ])
  ];
  return shellPage({ lang, title: page.title, description: page.description, canonicalPath, body, dict, ui, schema, image: SOLUTIONS[0].image });
}

function solutionPage(lang, dict, item) {
  const ui=UI[lang], du=DETAIL_UI[lang], data=dict.solution[item.id];
  const related = CASES.filter(c=>c.related.includes(item.id)).slice(0,3);
  const body=`
  <section class="detail-hero"><div class="detail-hero-image" style="background-image:linear-gradient(90deg,rgba(9,27,40,.9),rgba(9,27,40,.28)),url('${item.image}')"></div><div class="shell detail-hero-inner"><div><a class="breadcrumb" href="/${lang}/">← ${esc(ui.back)}</a><span class="detail-type">${esc(ui.solution)}</span><h1>${esc(data.title)}</h1><p>${esc(data.text)}</p><a class="btn btn-primary" href="#contact">${esc(ui.discuss)} →</a></div></div></section>
  <section class="section detail-scope"><div class="shell"><div class="section-head"><div><span class="eyebrow">${esc(ui.scope)}</span><h2>${esc(data.title)}</h2></div><p>${esc(data.text)}</p></div><div class="detail-cap-grid"><article><span>01</span><strong>${esc(data.a)}</strong></article><article><span>02</span><strong>${esc(data.b)}</strong></article><article><span>03</span><strong>${esc(data.c)}</strong></article></div></div></section>
  ${readingSection(lang, `solutions/${item.slug}`)}
  <section class="section process-section"><div class="shell"><div class="section-head"><div><span class="eyebrow">PROJECT DELIVERY</span><h2>${esc(ui.delivery)}</h2></div><p>${esc(dict.process.desc)}</p></div><div class="process-grid">${processCards(dict)}</div></div></section>
  ${related.length ? `<section class="section cases-section"><div class="shell"><div class="section-head"><div><span class="eyebrow">PROJECTS</span><h2>${esc(ui.relatedCases)}</h2></div></div><div class="detail-related-grid">${related.map(c=>`<a class="case-card" href="/${lang}/cases/${c.slug}/"><img src="${c.image}" alt="" loading="lazy"><div class="case-body"><span class="case-market">${esc(du.scenarioLabel)} · ${esc(dict.case[c.id].market)}</span><h3>${esc(dict.case[c.id].title)}</h3><p>${esc(dict.case[c.id].text)}</p></div></a>`).join("")}</div></div></section>` : ""}
  `;
  const schema=[
    {"@context":"https://schema.org","@type":"Service","name":data.title,"description":data.text,"provider":{"@type":"Organization","name":"Zhuhai Xiaodu Intelligent Technology Co., Ltd."},"areaServed":"Worldwide"},
    breadcrumbJsonLd(lang,[{name:ui.home,path:`/${lang}/`},{name:ui.solutions,path:`/${lang}/solutions/`},{name:data.title,path:`/${lang}/solutions/${item.slug}/`}])
  ];
  return shellPage({lang,title:data.title,description:data.text,canonicalPath:`solutions/${item.slug}/`,body,dict,ui,schema,image:item.image});
}

function casePage(lang, dict, item) {
  const ui=UI[lang], du=DETAIL_UI[lang], data=dict.case[item.id];
  const pageTitle=`${du.scenarioPrefix}: ${data.title}`;
  const pageDescription=`${du.caseMetaIntro} ${data.text}`;
  const scopes=item.scope.map((path,i)=>`<article><span>${String(i+1).padStart(2,"0")}</span><strong>${esc(get(dict,path) || "")}</strong></article>`).join("");
  const related=item.related.map(id=>SOLUTIONS.find(s=>s.id===id)).filter(Boolean);
  const solutionNarrative=related.map(s=>`<article><span class="case-step-no">0${s.id}</span><div><strong>${esc(dict.solution[s.id].title)}</strong><p>${esc(dict.solution[s.id].text)}</p></div></article>`).join("");
  const acceptance=du.keyPoints.map((x,i)=>`<li><span>${String(i+1).padStart(2,"0")}</span><strong>${esc(x)}</strong></li>`).join("");
  const deliverables=du.clientGets.map((x,i)=>`<article><span>${String(i+1).padStart(2,"0")}</span><strong>${esc(x)}</strong></article>`).join("");
  const faqs=du.faqs.map(([q,a])=>`<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("");
  const emailSubject=encodeURIComponent("Project inquiry - "+data.title);
  const body=`
  <section class="detail-hero case-study-hero"><div class="detail-hero-image" style="background-image:linear-gradient(90deg,rgba(9,27,40,.93),rgba(9,27,40,.18)),url('${item.image}')"></div><div class="shell detail-hero-inner"><div><a class="breadcrumb" href="/${lang}/cases/">← ${esc(ui.back)}</a><span class="detail-type">${esc(du.scenarioLabel)} · ${esc(data.market)}</span><h1>${esc(pageTitle)}</h1><p>${esc(data.text)}</p><div class="hero-actions"><a class="btn btn-primary" href="mailto:abd.yusuf.ibrahim.mustafa@gmail.com?subject=${emailSubject}">${esc(ui.discuss)} →</a><a class="btn btn-ghost" href="tel:+8613242694270">Yusuf · ${esc(ui.phoneLabel)}: +86 13242694270</a></div></div></div></section>

  <p class="case-disclosure shell">${esc(du.caseDisclosure)}</p>
  ${readingSection(lang, `cases/${item.slug}`)}

  <section class="case-facts"><div class="shell case-facts-grid">
    <div><span>${esc(du.market)}</span><strong>${esc(data.market)}</strong></div>
    <div><span>${esc(du.application)}</span><strong>${esc(data.title)}</strong></div>
    <div><span>${esc(du.deliveryModel)}</span><strong>${esc(du.turnkey)}</strong></div>
  </div></section>

  <section class="section case-story-section"><div class="shell case-story-grid">
    <div class="case-story-copy"><span class="eyebrow">01 · CONTEXT</span><h2>${esc(du.challenge)}</h2><p>${esc(data.text)}</p></div>
    <aside class="case-story-panel"><span class="eyebrow">02 · SYSTEM</span><h3>${esc(du.architecture)}</h3><div class="case-solution-stack">${solutionNarrative}</div></aside>
  </div></section>

  <section class="section detail-scope"><div class="shell"><div class="section-head"><div><span class="eyebrow">03 · SCOPE</span><h2>${esc(du.scope)}</h2></div><p>${esc(data.text)}</p></div><div class="detail-cap-grid detail-cap-grid-four">${scopes}</div></div></section>

  <section class="section acceptance-section"><div class="shell acceptance-layout">
    <div><span class="eyebrow">04 · ACCEPTANCE</span><h2>${esc(du.acceptance)}</h2></div>
    <ol class="acceptance-list">${acceptance}</ol>
  </div></section>

  <section class="section deliverables-section"><div class="shell"><div class="section-head"><div><span class="eyebrow">05 · DELIVERABLES</span><h2>${esc(du.deliverables)}</h2></div><p>${esc(dict.process.desc)}</p></div><div class="detail-cap-grid detail-cap-grid-four">${deliverables}</div></div></section>

  <section class="section process-section"><div class="shell"><div class="section-head"><div><span class="eyebrow">06 · DELIVERY</span><h2>${esc(ui.delivery)}</h2></div><p>${esc(dict.process.desc)}</p></div><div class="process-grid">${processCards(dict)}</div></div></section>

  <section class="section cases-section"><div class="shell"><div class="section-head"><div><span class="eyebrow">SOLUTIONS</span><h2>${esc(ui.relatedSolutions)}</h2></div></div><div class="detail-related-grid">${related.map(s=>`<a class="case-card" href="/${lang}/solutions/${s.slug}/"><img src="${s.image}" alt="" loading="lazy"><div class="case-body"><span class="case-market">${esc(ui.solution)}</span><h3>${esc(dict.solution[s.id].title)}</h3><p>${esc(dict.solution[s.id].text)}</p></div></a>`).join("")}</div></div></section>

  <section class="section faq-section"><div class="shell faq-layout"><div><span class="eyebrow">FAQ</span><h2>${esc(du.faqTitle)}</h2></div><div class="faq-list">${faqs}</div></div></section>
  `;
  const schema=[
    {"@context":"https://schema.org","@type":"Article","headline":pageTitle,"description":pageDescription,"image":[item.image],"author":{"@type":"Organization","name":"Zhuhai Xiaodu Intelligent Technology Co., Ltd."},"about":data.market},
    faqJsonLd(du),
    breadcrumbJsonLd(lang,[{name:ui.home,path:`/${lang}/`},{name:ui.cases,path:`/${lang}/cases/`},{name:pageTitle,path:`/${lang}/cases/${item.slug}/`}])
  ];
  return shellPage({lang,title:pageTitle,description:pageDescription,canonicalPath:`cases/${item.slug}/`,body,dict,ui,schema,image:item.image});
}

function casesIndexPage(lang, dict) {
  const ui=UI[lang], du=DETAIL_UI[lang];
  const cards=CASES.map(c=>`<a class="case-card" href="/${lang}/cases/${c.slug}/"><img src="${c.image}" alt="" loading="lazy"><div class="case-body"><span class="case-market">${esc(du.scenarioLabel)} · ${esc(dict.case[c.id].market)}</span><h2>${esc(dict.case[c.id].title)}</h2><p>${esc(dict.case[c.id].text)}</p></div></a>`).join("");
  const body=`<section class="library-hero"><div class="shell"><span class="eyebrow">PROJECT CASES</span><h1>${esc(du.casesTitle)}</h1><p>${esc(du.casesIntro)}</p><p class="case-disclosure">${esc(du.caseDisclosure)}</p></div></section><section class="section cases-section"><div class="shell"><div class="case-grid library-grid">${cards}</div></div></section>`;
  return shellPage({lang,title:du.casesTitle,description:du.casesIntro,canonicalPath:"cases/",body,dict,ui});
}

function solutionsIndexPage(lang, dict) {
  const ui=UI[lang], du=DETAIL_UI[lang];
  const overview=SOLUTION_OVERVIEW[lang];
  const cards=SOLUTIONS.map(s=>`<a class="case-card" href="/${lang}/solutions/${s.slug}/"><img src="${s.image.replace("h=900&w=1600","h=506&w=900")}" alt="" loading="lazy"><div class="case-body"><span class="case-market">${esc(ui.solution)}</span><h2>${esc(dict.solution[s.id].title)}</h2><p>${esc(dict.solution[s.id].text)}</p></div></a>`).join("");
  const integrationCards=overview.layers.map((item,index)=>`<article><span>0${index+1}</span><strong>${esc(item.title)}</strong><p>${esc(item.text)}</p></article>`).join("");
  const briefCards=overview.briefItems.map((item,index)=>`<article><span>0${index+1}</span><strong>${esc(item)}</strong></article>`).join("");
  const guide=AUTOMATION_GUIDE[lang];
  const guideLink=guide ? `<section class="section guide-callout"><div class="shell"><span class="eyebrow">${esc(guide.eyebrow)}</span><h2>${esc(guide.title)}</h2><p>${esc(guide.intro)}</p><a class="btn btn-primary" href="/${lang}/resources/${AUTOMATION_GUIDE_SLUG}/">${esc(lang==="zh-cn"?"查看项目清单":"Read the project checklist")} →</a></div></section>` : "";
  const body=`${aiSopFeature(lang,dict)}<section class="library-hero"><div class="shell"><span class="eyebrow">SOLUTIONS</span><h1>${esc(du.solutionsTitle)}</h1><p>${esc(du.solutionsIntro)}</p></div></section><section class="section cases-section"><div class="shell"><div class="case-grid library-grid">${cards}</div></div></section>${topicCallout(lang)}<section class="section detail-scope"><div class="shell"><div class="section-head"><div><span class="eyebrow">${esc(overview.eyebrow)}</span><h2>${esc(overview.title)}</h2></div><p>${esc(overview.intro)}</p></div><div class="detail-cap-grid detail-cap-grid-four">${integrationCards}</div></div></section><section class="section process-section"><div class="shell"><div class="section-head"><div><span class="eyebrow">${esc(overview.briefEyebrow)}</span><h2>${esc(overview.briefTitle)}</h2></div><p>${esc(overview.briefIntro)}</p></div><div class="process-grid">${briefCards}</div></div></section>${guideLink}`;
  return shellPage({lang,title:du.solutionsTitle,description:du.solutionsIntro,canonicalPath:"solutions/",body,dict,ui});
}

function automationGuidePage(lang, dict) {
  const guide=AUTOMATION_GUIDE[lang], ui=UI[lang];
  const canonicalPath=`resources/${AUTOMATION_GUIDE_SLUG}/`;
  const sections=guide.sections.map((section,index)=>`<section class="guide-block"><span class="guide-number">0${index+1}</span><h2>${esc(section.title)}</h2><p>${esc(section.body)}</p><ul>${section.checks.map(check=>`<li>${esc(check)}</li>`).join("")}</ul></section>`).join("");
  const questions=guide.questions.map(question=>`<li>${esc(question)}</li>`).join("");
  const faqs=guide.faq.map(item=>`<details><summary>${esc(item.question)}</summary><p>${esc(item.answer)}</p></details>`).join("");
  const sources=guide.sources.map(source=>`<li><a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(source.label)}</a></li>`).join("");
  const links=guide.links.map(link=>`<li><a href="/${lang}/${link.path}">${esc(link.label)}</a></li>`).join("");
  const body=`
  <section class="library-hero guide-hero"><div class="shell"><a class="breadcrumb" href="/${lang}/solutions/">← ${esc(ui.solutions)}</a><span class="eyebrow">${esc(guide.eyebrow)}</span><h1>${esc(guide.title)}</h1><p>${esc(guide.intro)}</p></div></section>
  <article class="section guide-content"><div class="shell guide-layout"><div class="guide-main">${sections}<section class="guide-block"><h2>${esc(guide.decisionTitle)}</h2><ul>${questions}</ul></section><section class="section faq-section guide-faq"><div class="faq-layout"><div><span class="eyebrow">FAQ</span><h2>${esc(lang==="zh-cn"?"常见问题":"Frequently asked questions")}</h2></div><div class="faq-list">${faqs}</div></div></section><section class="guide-note"><h2>${esc(guide.noteTitle)}</h2><p>${esc(guide.note)}</p></section><section class="guide-sources"><h2>${esc(guide.sourcesTitle)}</h2><ul>${sources}</ul></section><p class="guide-attribution">${esc(guide.sourceNote)}</p></div><aside class="guide-sidebar"><h2>${esc(guide.relatedTitle)}</h2><ul>${links}</ul><a class="btn btn-primary" href="/${lang}/contact/">${esc(ui.contactYusuf)} →</a></aside></div></article>`;
  const canonical=`${BASE}/${lang}/${canonicalPath}`;
  const org={"@type":"Organization","name":"Zhuhai Xiaodu Intelligent Technology Co., Ltd.","url":BASE+"/"};
  const schema=[
    {"@context":"https://schema.org","@type":"Article","headline":guide.title,"description":guide.description,"inLanguage":LANGS[lang].asset,"dateModified":"2026-10-08","author":org,"publisher":org,"mainEntityOfPage":canonical,"about":["industrial automation","system integration","project acceptance testing"]},
    {"@context":"https://schema.org","@type":"FAQPage","mainEntity":guide.faq.map(item=>({"@type":"Question","name":item.question,"acceptedAnswer":{"@type":"Answer","text":item.answer}}))},
    breadcrumbJsonLd(lang,[{name:ui.home,path:`/${lang}/`},{name:ui.solutions,path:`/${lang}/solutions/`},{name:guide.title,path:`/${lang}/${canonicalPath}`}])
  ];
  return shellPage({lang,title:guide.title,description:guide.description,canonicalPath,body,dict,ui,schema,image:SOLUTIONS[0].image,availableLanguages:Object.keys(AUTOMATION_GUIDE)});
}

function industriesIndexPage(lang, dict) {
  const ui=UI[lang], du=DETAIL_UI[lang];
  const cards=INDUSTRIES.map((x,i)=>{
    const firstCase=CASES.find(c=>c.id===x.cases[0]);
    const title=du.industryNames[x.key];
    const desc=dict.case[x.cases[0]].text;
    return "<a class=\"case-card industry-card\" href=\"/"+lang+"/industries/"+x.slug+"/\"><img src=\""+firstCase.image+"\" alt=\"\" loading=\"lazy\"><div class=\"case-body\"><span class=\"case-market\">"+esc(du.industryLabel)+"</span><h3>"+esc(title)+"</h3><p>"+esc(desc)+"</p></div></a>";
  }).join("");
  const title=lang==="en" ? "Industrial Automation by Industry" : du.industriesTitle;
  const description=lang==="en"
    ? "Industrial automation system integration for manufacturing, mining, laboratory, logistics and process industries. Compare applications, system scopes and project examples by operating environment."
    : du.industriesIntro;
  const guide=AUTOMATION_GUIDE[lang];
  const checklistLabel={"zh-cn":"查看项目清单","zh-tw":"查看專案清單",en:"Read the project checklist",ja:"チェックリストを見る",es:"Ver la lista del proyecto",pt:"Ver a lista do projeto",ru:"Открыть список проекта"}[lang] || "View the project checklist";
  const checklistLink=guide && lang!=="en" ? `<section class="section guide-callout"><div class="shell"><span class="eyebrow">${esc(guide.eyebrow)}</span><h2>${esc(guide.title)}</h2><p>${esc(guide.intro)}</p><a class="btn btn-primary" href="/${lang}/resources/${AUTOMATION_GUIDE_SLUG}/">${esc(checklistLabel)} →</a></div></section>` : "";
  const editorial=lang==="en" ? [
    "<section class=\"section\"><div class=\"shell\"><div class=\"section-head\"><div><span class=\"eyebrow\">SYSTEM INTEGRATION</span><h2>What industrial automation integration covers</h2></div></div>",
    "<p>An industrial automation system integrator connects equipment, controls, software and operating procedures around a defined production requirement. The engineering task is to agree what the system must do, how it exchanges signals and data with existing assets, how abnormal conditions are handled, and how the result will be accepted.</p>",
    "<p>Xiaodu’s solution areas include <a href=\"/en/solutions/robotic-automation/\">robotic automation</a>, <a href=\"/en/solutions/robotic-workstation/\">robotic workstations</a>, <a href=\"/en/solutions/machine-vision/\">machine vision</a>, <a href=\"/en/solutions/automated-sampling-lab/\">automated sampling and laboratory automation</a>, <a href=\"/en/solutions/custom-equipment-integration/\">custom equipment integration</a>, <a href=\"/en/solutions/industrial-software-data/\">industrial software and production data</a>, and <a href=\"/en/solutions/intelligent-workflow-automation/\">intelligent workflow automation</a>. The right combination depends on the process, materials, throughput, existing machinery and acceptance criteria.</p>",
    "<h2>Plan around the operating environment</h2>",
    "<ul><li><strong>Manufacturing:</strong> define part presentation, machine tending, assembly steps, inspection points, changeovers and traceability before selecting a robot or cell layout. The cell scope is on the <a href=\"/en/solutions/robotic-workstation/\">robotic workstation</a> page.</li>",
    "<li><strong>Mining and bulk materials:</strong> map material flow, sampling points, sample preparation, transfer routes, dust or moisture constraints and laboratory handoff. That handoff is described under <a href=\"/en/industries/laboratory-automation/\">laboratory automation</a>.</li>",
    "<li><strong>Laboratories:</strong> specify sample identity, preparation steps, instrument interfaces, exception handling and result recording. The published boundary is on the <a href=\"/en/industries/laboratory-automation/\">laboratory automation</a> page.</li>",
    "<li><strong>Logistics and warehousing:</strong> document receiving, identification, routing, conveyor or palletizing interfaces, order data and how operators recover from blocked flows.</li>",
    "<li><strong>Process and heavy industry:</strong> establish the control boundary, field signals, operating states, interlocks, alarms and the information operators need to act safely.</li></ul>",
    "<h2>Define interfaces and acceptance before detailed design</h2>",
    "<p>A useful project brief identifies the process owner, production target, product or material range, existing equipment, utilities, floor layout, communications protocols and safety responsibilities. It also describes normal operation, startup, shutdown, changeover, fault recovery and manual fallback. These details let the buyer and integrator compare alternatives on the same scope instead of comparing equipment prices that include different assumptions.</p>",
    "<p>Acceptance should be written in observable terms: the sequence to demonstrate, the operating conditions to test, the quality or cycle-time measures that matter, the records to retain and the documents to hand over. Factory and site acceptance testing (FAT/SAT) can then be planned against the agreed requirements. Specific standards, certifications, performance guarantees and site work must be confirmed for each project; this overview does not imply that any particular certification or result is included.</p>",
    "<h2>What to prepare for an initial review</h2>",
    "<p>Share a process description, photos or video, available drawings, product and material details, target capacity, current control architecture, known constraints, destination country and desired delivery window. If some information is missing, state the assumptions that need checking. A structured inquiry helps identify open engineering questions before a commercial scope is finalized.</p>",
    "<p>For a structured first pass, use the <a href=\"/en/resources/industrial-automation-project-checklist/\">industrial automation project checklist</a> to organize the process, capacity, equipment, control architecture, constraints and acceptance questions before starting an inquiry.</p>",
    "<p><em>Project pages linked from this hub are illustrative system scenarios and scope examples; they are not evidence of named customers or completed installations. Confirm project-specific capabilities, deliverables and responsibilities in a written proposal.</em></p></div></section>"
  ].join("") : "";
  const body=[
    "<section class=\"library-hero\"><div class=\"shell\"><span class=\"eyebrow\">INDUSTRIES</span><h1>"+esc(title)+"</h1><p>"+esc(du.industriesIntro)+"</p></div></section>",
    "<section class=\"section cases-section\"><div class=\"shell\"><div class=\"case-grid library-grid\">"+cards+"</div></div></section>",
    topicCallout(lang),
    editorial,
    checklistLink
  ].join("");
  return shellPage({lang,title,description,canonicalPath:"industries/",body,dict,ui});
}
function industryPage(lang, dict, item) {
  const ui=UI[lang], du=DETAIL_UI[lang], title=du.industryNames[item.key];
  const lab=item.slug==="laboratory-automation" ? LABORATORY_PAGES[lang] : null;
  const caseItems=item.cases.map(id=>CASES.find(c=>c.id===id)).filter(Boolean);
  const solutionItems=item.solutions.map(id=>SOLUTIONS.find(x=>x.id===id)).filter(Boolean);
  const heroImage=caseItems[0]?.image || solutionItems[0]?.image;
  const summary=caseItems.map(c=>dict.case[c.id].text).join(" ");
  const description=lab ? lab.description : summary;
  const intro=lab ? lab.intro : summary;
  const caseCards=caseItems.map(c=>`<a class="case-card" href="/${lang}/cases/${c.slug}/"><img src="${c.image}" alt="" loading="lazy"><div class="case-body"><span class="case-market">${esc(dict.case[c.id].market)}</span><h3>${esc(dict.case[c.id].title)}</h3><p>${esc(dict.case[c.id].text)}</p></div></a>`).join("");
  const solutionCards=solutionItems.map(x=>`<a class="case-card" href="/${lang}/solutions/${x.slug}/"><img src="${x.image}" alt="" loading="lazy"><div class="case-body"><span class="case-market">${esc(ui.solution)}</span><h3>${esc(dict.solution[x.id].title)}</h3><p>${esc(dict.solution[x.id].text)}</p></div></a>`).join("");
  const body=`
  <section class="detail-hero"><div class="detail-hero-image" style="background-image:linear-gradient(90deg,rgba(9,27,40,.93),rgba(9,27,40,.22)),url('${heroImage}')"></div><div class="shell detail-hero-inner"><div><a class="breadcrumb" href="/${lang}/industries/">← ${esc(ui.back)}</a><span class="detail-type">${esc(du.industryLabel)}</span><h1>${esc(title)}</h1><p>${esc(intro)}</p><a class="btn btn-primary" href="#contact">${esc(ui.discuss)} →</a></div></div></section>
  ${lab ? topicArticle(lang, lab) : readingSection(lang, `industries/${item.slug}`)}
  <section class="section cases-section"><div class="shell"><div class="section-head"><div><span class="eyebrow">PROJECTS</span><h2>${esc(du.industryCases)}</h2></div><p>${esc(du.industriesIntro)}</p></div><div class="detail-related-grid">${caseCards}</div></div></section>
  <section class="section process-section"><div class="shell"><div class="section-head"><div><span class="eyebrow">SOLUTIONS</span><h2>${esc(du.industrySolutions)}</h2></div></div><div class="detail-related-grid">${solutionCards}</div></div></section>
  ${lab ? topicFaq(lang, lab) : ""}
  `;
  const schema=[{"@context":"https://schema.org","@type":"CollectionPage","name":title,"description":description,"about":title}];
  if(lab) schema.push(topicFaqSchema(lab));
  schema.push(breadcrumbJsonLd(lang,[{name:ui.home,path:`/${lang}/`},{name:du.industriesTitle,path:`/${lang}/industries/`},{name:title,path:`/${lang}/industries/${item.slug}/`}]));
  return shellPage({lang,title,description,canonicalPath:`industries/${item.slug}/`,body,dict,ui,schema,image:heroImage});
}

function optionList(values) {
  return values.map(v=>`<option value="${esc(v)}">${esc(v)}</option>`).join("");
}

function inquiryPage(lang, dict) {
  const ui=UI[lang], q=INQUIRY_UI[lang];
  const body=`
  <section class="inquiry-hero"><div class="shell inquiry-hero-grid">
    <div><span class="eyebrow">${esc(dict.contact.inquiryLabel)}</span><h1>${esc(q.title)}</h1><p>${esc(q.intro)}</p></div>
    <aside><span>${esc(q.direct)}</span><strong>Yusuf</strong><a href="tel:+8613242694270">${esc(ui.phoneLabel)}: +86 13242694270</a><a href="mailto:abd.yusuf.ibrahim.mustafa@gmail.com">${esc(ui.emailLabel)}: abd.yusuf.ibrahim.mustafa@gmail.com</a></aside>
  </div></section>
  <section class="section inquiry-section"><div class="shell inquiry-layout">
    <form class="inquiry-form" method="post" action="/api/inquiry" enctype="multipart/form-data" data-inquiry-form
      data-required="${esc(q.required)}" data-sending="${esc(q.sending)}" data-success="${esc(q.success)}"
      data-file-error="${esc(dict.contact.fileError)}" data-file-total="${esc(dict.contact.fileTotal)}" data-error="${esc(dict.contact.inquiryError)}"
      data-emailed="${esc(q.emailed)}" data-fallback="${esc(dict.contact.inquiryFallback)}" data-open-email="${esc(q.openEmail)}"
      data-copy="${esc(q.copy)}" data-copied="${esc(q.copied)}" data-attach-note="${esc(q.attachNote)}" data-id-label="${esc(q.id)}">
      <input type="hidden" name="language" value="${esc(lang)}"><input type="hidden" name="sourcePage" value="/${esc(lang)}/contact/">
      <input class="hp-field" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">

      <fieldset><legend><span>01</span>${esc(q.basics)}</legend><div class="form-grid">
        <label><span>${esc(q.company)} *</span><input name="company" autocomplete="organization" required maxlength="160"></label>
        <label><span>${esc(q.name)} *</span><input name="name" autocomplete="name" required maxlength="120"></label>
        <label><span>${esc(q.email)} *</span><input name="email" type="email" autocomplete="email" required maxlength="180"></label>
        <label><span>${esc(q.phone)}</span><input name="phone" type="tel" autocomplete="tel" maxlength="120"></label>
        <label><span>${esc(q.country)} *</span><input name="country" autocomplete="country-name" required maxlength="120"></label>
        <label><span>${esc(q.contact)}</span><select name="preferredContact"><option value="Email">${esc(q.email)}</option><option>WhatsApp</option><option>Telegram</option><option value="Phone">${esc(ui.phoneLabel)}</option><option value="WeChat">${lang.startsWith("zh-") ? "微信" : "WeChat"}</option><option>Messenger</option></select></label>
      </div></fieldset>

      <fieldset><legend><span>02</span>${esc(q.project)}</legend><div class="form-grid">
        <label><span>${esc(q.type)} *</span><select name="projectType" required><option value=""></option>${optionList(q.projectTypes)}</select></label>
        <label><span>${esc(q.budget)}</span><select name="budget">${optionList(q.budgets)}</select></label>
        <label><span>${esc(q.timeline)}</span><select name="timeline">${optionList(q.timelines)}</select></label>
        <label class="form-span-2"><span>${esc(q.description)} *</span><textarea name="description" required minlength="20" maxlength="5000" rows="8"></textarea></label>
      </div></fieldset>

      <fieldset><legend><span>03</span>${esc(q.files)}</legend>
        <label class="file-drop"><input type="file" name="files" multiple data-files accept=".pdf,.jpg,.jpeg,.png,.webp,.zip,.step,.stp,.iges,.igs,.dxf,.dwg,.doc,.docx,.xls,.xlsx"><strong>${esc(q.upload)}</strong><small>${esc(q.uploadHint)}</small><span data-file-list></span></label>
      </fieldset>

      <label class="consent-row"><input type="checkbox" name="consent" value="yes" required><span>${esc(q.consent)}</span></label>
      <button class="btn inquiry-submit" type="submit" data-submit>${esc(q.submit)} <b>→</b></button>
      <div class="inquiry-result" data-result role="status" aria-live="polite" hidden></div>
    </form>

    <aside class="inquiry-side">
      <span class="eyebrow">${esc(ui.contact)}</span><h2>Yusuf</h2>
      <a href="tel:+8613242694270">${esc(ui.phoneLabel)}: +86 13242694270</a><a href="mailto:abd.yusuf.ibrahim.mustafa@gmail.com">${esc(ui.emailLabel)}: abd.yusuf.ibrahim.mustafa@gmail.com</a>
      <a href="https://wa.me/8613242694270">WhatsApp</a>
      <a href="https://t.me/+8613242694270">Telegram</a>
      <p>${lang === "zh-cn" || lang === "zh-tw" ? "微信" : "WeChat"} / Messenger: +86 13242694270</p>
      <a href="mailto:contact@xiaodu.tech">contact@xiaodu.tech</a>
      <p>Zhuhai Xiaodu Intelligent Technology Co., Ltd.</p>
    </aside>
  </div></section>
  <script src="/inquiry.js" defer></script>`;
  const schema={"@context":"https://schema.org","@type":"ContactPage","name":q.title,"description":q.intro,"mainEntity":{"@type":"Organization","name":"Zhuhai Xiaodu Intelligent Technology Co., Ltd.","email":"abd.yusuf.ibrahim.mustafa@gmail.com","telephone":"+86 13242694270","contactPoint":organizationJsonLd().contactPoint}};
  return shellPage({lang,title:q.title,description:q.intro,canonicalPath:"contact/",body,dict,ui,schema});
}

function inquiryId() {
  const d=new Date();
  const stamp=`${d.getUTCFullYear()}${String(d.getUTCMonth()+1).padStart(2,"0")}${String(d.getUTCDate()).padStart(2,"0")}`;
  const bytes=new Uint8Array(4); crypto.getRandomValues(bytes);
  const code=[...bytes].map(x=>x.toString(16).padStart(2,"0")).join("").toUpperCase();
  return `XD-${stamp}-${code}`;
}

function safeText(v,max=5000){ return String(v||"").trim().slice(0,max); }

async function handleInquiry(request, env) {
  try {
    const form=await request.formData();
    if(safeText(form.get("website"),200)) return Response.json({ok:true,inquiryId:inquiryId(),emailSent:false,archived:false});

    const id=inquiryId();
    const company=safeText(form.get("company"),160), name=safeText(form.get("name"),120), email=safeText(form.get("email"),180);
    const phone=safeText(form.get("phone"),120), country=safeText(form.get("country"),120), projectType=safeText(form.get("projectType"),160);
    const budget=safeText(form.get("budget"),120), timeline=safeText(form.get("timeline"),120), preferredContact=safeText(form.get("preferredContact"),80);
    const description=safeText(form.get("description"),5000), language=safeText(form.get("language"),20), sourcePage=safeText(form.get("sourcePage"),240);
    const consent=safeText(form.get("consent"),20);

    if(!company||!name||!email||!country||!projectType||description.length<20||consent!=="yes"||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
      return Response.json({ok:false,error:"validation_error"},{status:400});
    }

    const rawFiles=form.getAll("files").filter(x=>x && typeof x==="object" && typeof x.arrayBuffer==="function" && x.size>0);
    if(rawFiles.length>5) return Response.json({ok:false,error:"too_many_files"},{status:400});
    const totalBytes=rawFiles.reduce((n,x)=>n+x.size,0);
    if(totalBytes>4*1024*1024) return Response.json({ok:false,error:"files_too_large"},{status:400});

    const fileMeta=rawFiles.map(x=>({name:x.name,size:x.size,type:x.type||"application/octet-stream"}));
    const summary=[
      `Inquiry ID: ${id}`,`Company: ${company}`,`Contact: ${name}`,`Email: ${email}`,`Phone: ${phone||"-"}`,
      `Country/Region: ${country}`,`Preferred contact: ${preferredContact||"-"}`,`Project type: ${projectType}`,
      `Budget: ${budget||"-"}`,`Timeline: ${timeline||"-"}`,`Language: ${language||"-"}`,
      `Files: ${fileMeta.map(x=>x.name).join(", ")||"None"}`,`Source: ${sourcePage||"-"}`,"","Project description:",description
    ].join("\n");

    let archived=false;
    if(env.DB && typeof env.DB.prepare==="function"){
      try{
        await env.DB.prepare(`CREATE TABLE IF NOT EXISTS inquiries (
          id TEXT PRIMARY KEY, created_at TEXT NOT NULL, company TEXT, contact_name TEXT, email TEXT, phone TEXT,
          country TEXT, preferred_contact TEXT, project_type TEXT, budget TEXT, timeline TEXT, language TEXT,
          source_page TEXT, description TEXT, files_json TEXT, email_sent INTEGER DEFAULT 0
        )`).run();
        await env.DB.prepare(`INSERT INTO inquiries
          (id,created_at,company,contact_name,email,phone,country,preferred_contact,project_type,budget,timeline,language,source_page,description,files_json)
          VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`)
          .bind(id,new Date().toISOString(),company,name,email,phone,country,preferredContact,projectType,budget,timeline,language,sourcePage,description,JSON.stringify(fileMeta)).run();
        archived=true;
      }catch(e){ console.error("D1 inquiry archive failed",e); }
    }

    let emailSent=false, messageId=null;
    if(env.EMAIL && typeof env.EMAIL.send==="function"){
      try{
        const attachments=[];
        for(const file of rawFiles){
          attachments.push({content:await file.arrayBuffer(),filename:file.name,type:file.type||"application/octet-stream",disposition:"attachment"});
        }
        const result=await sendProjectEmail(env.EMAIL, {
          replyTo:{email,name},
          subject:`[${id}] ${projectType} — ${company} / ${country}`,
          text:summary,
          html:`<h2>New Project Inquiry — ${id}</h2><pre style="white-space:pre-wrap;font-family:Arial,sans-serif">${esc(summary)}</pre>`,
          attachments
        });
        emailSent=true; messageId=result?.messageId||null;
        if(archived&&env.DB) await env.DB.prepare("UPDATE inquiries SET email_sent=1 WHERE id=?").bind(id).run();
      }catch(e){ console.error("Inquiry email failed",e); }
    }

    const subject=encodeURIComponent(`[${id}] Project Inquiry — ${projectType} — ${company}`);
    const body=encodeURIComponent(summary+"\n\nSelected files must be attached manually if this email fallback is used.");
    return Response.json({
      ok:true,inquiryId:id,emailSent,archived,messageId,summary,
      fallbackMailto:`mailto:${projectEmailAddress}?subject=${subject}&body=${body}`,
      files:fileMeta
    },{headers:{"cache-control":"no-store"}});
  }catch(e){
    console.error("Inquiry handler failed",e);
    return Response.json({ok:false,error:"server_error"},{status:500,headers:{"cache-control":"no-store"}});
  }
}


const AISOP_COPY = {
  "en": [
    "AI-SOP | Visual process verification",
    "Check assembly steps as they happen.",
    "Configure work instructions, recognize visible actions and parts, evaluate step order and count, and retain evidence at the workstation.",
    "Explore AI-SOP",
    "Discuss a pilot",
    "Process verification",
    "SOP authoring and version control|Action and part recognition|Step order, count and region rules|Tool and PLC feedback integration|Execution records and exception evidence",
    "Typical applications",
    "Manual assembly, battery pack assembly, electronics, wiring harnesses, electrical cabinets and inspection stations.",
    "A practical pilot",
    "Start with one workstation and a defined set of steps. Collect representative recordings, agree acceptance metrics, validate on independent samples and review exceptions before expanding.",
    "Demonstration boundary",
    "Camera evidence cannot independently certify hidden defects, torque or safety-critical conditions. Model performance and hardware interfaces require project-specific validation."
  ],
  "zh-cn": [
    "AI-SOP｜视觉工序防错",
    "在操作发生时，核验关键工序。",
    "配置作业指导书，识别可见动作及部件，判断步骤顺序与次数，并在工位保留执行证据。",
    "了解 AI-SOP",
    "咨询试点",
    "工序核验",
    "SOP 编排与版本管理|动作与部件识别|步骤顺序、次数及区域规则|工具与 PLC 反馈集成|执行记录及异常留证",
    "典型应用",
    "人工装配、电池包、电子制造、线束装配、电气柜与检测工位。",
    "单工位试点",
    "从一个工位与明确的步骤开始。采集代表性视频，约定验收指标，使用独立样本验证并复核异常，再逐步扩展。",
    "技术边界",
    "视觉证据不能独立证明隐藏缺陷、扭矩或安全关键条件。模型性能及硬件接口须按项目验证。"
  ],
  "zh-tw": [
    "AI-SOP｜視覺工序防錯",
    "在操作發生時，核驗關鍵工序。",
    "設定作業指導書，辨識可見動作及零件，判斷步驟順序與次數，並在工位保留執行證據。",
    "了解 AI-SOP",
    "洽詢試點",
    "工序核驗",
    "SOP 編排與版本管理|動作與零件辨識|步驟順序、次數及區域規則|工具與 PLC 回饋整合|執行記錄與異常留證",
    "典型應用",
    "人工組裝、電池包、電子製造、線束組裝、電氣櫃及檢測工位。",
    "單工位試點",
    "從一個工位與明確步驟開始，收集代表性影片、約定驗收指標，以獨立樣本驗證並複核異常，再逐步擴展。",
    "技術邊界",
    "視覺證據不能獨立證明隱藏缺陷、扭矩或安全關鍵條件。模型效能及硬體介面須按專案驗證。"
  ],
  "ja": [
    "AI-SOP | 画像による工程検証",
    "作業中に重要な工程を確認。",
    "作業手順を設定し、見える動作や部品を認識。順序や回数を照合し、作業証跡を保存します。",
    "AI-SOP の詳細",
    "試験導入の相談",
    "工程検証",
    "SOP 作成と版管理|動作・部品認識|順序・回数・領域ルール|工具・PLC の連携|実行記録と異常証跡",
    "主な用途",
    "手作業組立、バッテリーパック、電子機器、ワイヤーハーネス、制御盤、検査工程。",
    "単一工程での試験導入",
    "対象工程を決め、代表動画を収集し、合格基準を合意。独立サンプルによる検証と異常の確認後に展開します。",
    "技術上の制約",
    "映像のみでは内部欠陥、トルク、安全上重要な条件を証明できません。性能と機器接続は案件ごとに検証します。"
  ],
  "es": [
    "AI-SOP | Verificación visual de procesos",
    "Compruebe las operaciones durante el montaje.",
    "Configure instrucciones, reconozca acciones y piezas visibles, evalúe el orden y los recuentos, y conserve evidencias en el puesto.",
    "Conocer AI-SOP",
    "Consultar un piloto",
    "Verificación del proceso",
    "Edición y versiones de SOP|Reconocimiento de acciones y piezas|Reglas de orden, recuento y región|Integración con herramientas y PLC|Registros y evidencias de excepciones",
    "Aplicaciones típicas",
    "Montaje manual, baterías, electrónica, cableado, armarios eléctricos y puestos de inspección.",
    "Piloto en un puesto",
    "Defina las operaciones, recopile vídeos representativos y acuerde criterios de aceptación. Valide con muestras independientes antes de ampliar.",
    "Límites técnicos",
    "La imagen no certifica defectos ocultos, par de apriete ni condiciones de seguridad. El rendimiento y las interfaces deben validarse por proyecto."
  ],
  "pt": [
    "AI-SOP | Verificação visual de processos",
    "Verifique as operações durante a montagem.",
    "Configure instruções, reconheça ações e peças visíveis, avalie a sequência e as contagens e guarde evidências no posto.",
    "Conhecer AI-SOP",
    "Consultar um piloto",
    "Verificação do processo",
    "Edição e versões de SOP|Reconhecimento de ações e peças|Regras de sequência, contagem e região|Integração com ferramentas e PLC|Registos e evidências de exceções",
    "Aplicações típicas",
    "Montagem manual, baterias, eletrónica, cablagem, quadros elétricos e postos de inspeção.",
    "Piloto num posto",
    "Defina operações, recolha vídeos representativos e acorde critérios de aceitação. Valide com amostras independentes antes de expandir.",
    "Limites técnicos",
    "As imagens não certificam defeitos ocultos, binário de aperto ou condições de segurança. O desempenho e as interfaces exigem validação por projeto."
  ],
  "ru": [
    "AI-SOP | Визуальная проверка процессов",
    "Проверяйте операции во время сборки.",
    "Настраивайте инструкции, распознавайте видимые действия и детали, проверяйте порядок и количество операций, сохраняйте подтверждающие записи.",
    "Подробнее об AI-SOP",
    "Обсудить пилот",
    "Проверка процесса",
    "Редактор и версии SOP|Распознавание действий и деталей|Правила порядка, количества и зон|Интеграция с инструментами и ПЛК|Записи выполнения и отклонений",
    "Типовые применения",
    "Ручная сборка, аккумуляторы, электроника, жгуты проводов, электрические шкафы и контрольные посты.",
    "Пилот на одном посту",
    "Определите операции, соберите типовые видео и согласуйте критерии приёмки. Проверьте на независимых данных перед масштабированием.",
    "Технические ограничения",
    "Видео не подтверждает скрытые дефекты, момент затяжки или безопасность. Характеристики и интерфейсы проверяются для каждого проекта."
  ]
};
function aiSopFeature(lang, dict, full=false) {
 const [label,title,desc,,pilot]=AISOP_COPY[lang];
 const heading=full?"h1":"h2";
 const path=full?"/ai-sop/":"/"+lang+"/solutions/ai-sop/";
 const linkLabel=full ? dict.aiSop.productSite : dict.aiSop.learn;
 return `<section id="ai-sop" class="section" style="background:#102c3a;color:#f5fafb;padding:clamp(38px,6vw,85px) 0">
 <div class="shell" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,330px),1fr));gap:36px;align-items:center">
 <div><span class="eyebrow" style="color:#7de0d1">${esc(label)}</span><${heading} style="color:white;font-size:clamp(32px,4.8vw,58px);line-height:1.12;margin:16px 0">${esc(title)}</${heading}><p style="color:#d4e7ea;font-size:1.12rem;max-width:58ch">${esc(desc)}</p><div class="hero-actions" style="margin-top:25px"><a class="btn btn-primary" href="${path}"${full ? ' hreflang="en"' : ''}>${esc(linkLabel)} →</a><a class="btn btn-light" href="/${lang}/contact/">${esc(pilot)}</a></div></div>
 <div style="border:1px solid #59706e;padding:12px;background:#253b3f;border-radius:9px"><a href="/ai-sop/vision-demo" hreflang="en"><img src="/ai-sop/media/process-5.jpg" alt="${esc(dict.aiSop.imageAlt)}" loading="lazy" style="width:100%;height:auto;display:block;border-radius:3px"></a><div style="display:flex;gap:15px;flex-wrap:wrap;margin:14px 8px 5px"><a style="color:#b7dfca;font-weight:bold" href="/ai-sop/vision-demo" hreflang="en">${esc(dict.aiSop.videos)} →</a><a style="color:#b7dfca;font-weight:bold" href="/ai-sop/#process-demo" hreflang="en">${esc(dict.aiSop.demo)} →</a><a style="color:#b7dfca;font-weight:bold" href="/ai-sop/brochure.pdf" hreflang="en">${esc(dict.aiSop.brochure)} ↓</a></div></div>
 </div></section>`;
}
function aiSopPage(lang,dict) {
 const [label,,desc,,pilot,cap,items,apps,applications,pilotTitle,pilotText,boundary,boundaryText]=AISOP_COPY[lang];
 const ui=UI[lang];
 const body=aiSopFeature(lang,dict,true)+`<section class="section detail-scope"><div class="shell"><div class="section-head"><h2>${esc(cap)}</h2></div><div class="detail-cap-grid">${items.split("|").map((x,i)=>`<article><span>0${i+1}</span><h3>${esc(x)}</h3></article>`).join("")}</div></div></section><section class="section"><div class="shell"><h2>${esc(apps)}</h2><p>${esc(applications)}</p><h2 style="margin-top:32px">${esc(pilotTitle)}</h2><p>${esc(pilotText)}</p><div style="margin-top:28px;padding:20px;border-left:4px solid #197d83;background:#eff5f5;color:#193541"><strong>${esc(boundary)}</strong><p>${esc(boundaryText)}</p></div><a class="btn btn-primary" style="margin-top:25px" href="/${lang}/contact/">${esc(pilot)} →</a></div></section>`;
 return shellPage({lang,title:label,description:desc,canonicalPath:"solutions/ai-sop/",body,dict,ui,image:BASE+"/ai-sop/media/process-5.jpg"});
}

async function homePage(request, env, lang, dict) {
  const assetReq = new Request(new URL("/index.html", request.url), request);
  const baseRes = await env.ASSETS.fetch(assetReq);
  const ui=UI[lang];
  const canonical = `${BASE}/${lang}/`;
  const socialImage = SOLUTIONS[0].image;
  const searchDescription = compactSearchDescription(dict.meta.description);
  const ogLocale = {"zh-cn":"zh_CN","zh-tw":"zh_TW",en:"en_US",ja:"ja_JP",es:"es_ES",pt:"pt_BR",ru:"ru_RU"}[lang];
  const links = Object.keys(LANGS).map(code => `<link rel="alternate" hreflang="${LANGS[code].asset}" href="${BASE}/${code}/">`).join("") + `<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${BASE}/en/">`;
  const socialTags = `<meta property="og:site_name" content="Zhuhai Xiaodu Intelligent Technology"><meta property="og:type" content="website"><meta property="og:title" content="${esc(dict.meta.title)}"><meta property="og:description" content="${esc(searchDescription)}"><meta property="og:url" content="${canonical}"><meta property="og:locale" content="${ogLocale}"><meta property="og:image" content="${esc(socialImage)}"><meta property="og:image:width" content="1600"><meta property="og:image:height" content="900"><meta property="og:image:alt" content="${esc(dict.meta.title)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(dict.meta.title)}"><meta name="twitter:description" content="${esc(searchDescription)}"><meta name="twitter:image" content="${esc(socialImage)}"><meta name="twitter:image:alt" content="${esc(dict.meta.title)}">`;
  return new HTMLRewriter()
    .on("html",{element(e){e.setAttribute("lang",LANGS[lang].asset)}})
    .on("#solutions",{element(e){e.before(aiSopFeature(lang,dict),{html:true})}})
    .on("nav.main-nav",{element(e){e.prepend(`<a href="/${lang}/solutions/ai-sop/">AI-SOP</a>`,{html:true})}})
    .on("head",{element(e){e.append(links,{html:true});e.append(`${socialTags}<script type="application/ld+json">${sitePageJsonLd(lang,dict.meta.title,searchDescription,canonical)}</script>`,{html:true})}})
    .on("title",{element(e){e.setInnerContent(dict.meta.title)}})
    .on('meta[name="description"]',{element(e){e.setAttribute("content",searchDescription)}})
    .on("[data-i18n]",{element(e){const v=get(dict,e.getAttribute("data-i18n"));if(typeof v==="string")e.setInnerContent(v)}})
    .on("[data-i18n-label]",{element(e){e.setAttribute("aria-label",get(dict,e.getAttribute("data-i18n-label")))}})
    .on("[data-route]",{element(e){e.setAttribute("href",`/${lang}/${e.getAttribute("data-route")}/`)}})
    .transform(baseRes);
}

function sitemap() {
  const urls=aiSopPagePaths.map(aiSopPageUrl);
  for(const lang of Object.keys(LANGS)){
    urls.push(`${BASE}/${lang}/`);
    urls.push(`${BASE}/${lang}/contact/`);
    urls.push(`${BASE}/${lang}/solutions/`);
    urls.push(`${BASE}/${lang}/solutions/ai-sop/`);
    urls.push(`${BASE}/${lang}/cases/`);
    urls.push(`${BASE}/${lang}/industries/`);
    if (AUTOMATION_GUIDE[lang]) urls.push(`${BASE}/${lang}/resources/${AUTOMATION_GUIDE_SLUG}/`);
    for(const i of INDUSTRIES) urls.push(`${BASE}/${lang}/industries/${i.slug}/`);
    for(const s of SOLUTIONS) urls.push(`${BASE}/${lang}/solutions/${s.slug}/`);
    urls.push(`${BASE}/${lang}/solutions/${WORKSTATION_SLUG}/`);
    for(const c of CASES) urls.push(`${BASE}/${lang}/cases/${c.slug}/`);
  }
  const baseline="2026-10-03T22:37:05.000Z";
  const refreshed="2026-11-30";
  const updatedAt=(url)=>{
    const path=new URL(url).pathname;
    if(path.startsWith("/ai-sop/") || /\/solutions\/ai-sop\/$/.test(path) || /^\/(zh-cn|zh-tw|en|ja|es|pt|ru)\/(?:contact\/)?$/.test(path)) return "2026-12-07";
    if(/\/solutions\/robotic-workstation\/$/.test(path)) return refreshed;
    if(/\/industries\/laboratory-automation\/$/.test(path)) return refreshed;
    if(/\/solutions\/(robotic-automation|automated-sampling-lab)\/$/.test(path)) return refreshed;
    if(/\/cases\/(flexible-robotic-workstation|laboratory-robotic-automation|robot-machine-tending-inspection)\/$/.test(path)) return refreshed;
    if(/\/industries\/(precision-manufacturing|mining-bulk-materials)\/$/.test(path)) return refreshed;
    if(/\/(solutions|industries)\/$/.test(path)) return refreshed;
    if(/^\/(en|zh-cn)\/resources\/industrial-automation-project-checklist\/$/.test(path)) return "2026-10-08";
    if(/^\/(zh-cn|zh-tw)\/cases\/$/.test(path)) return "2026-10-03T23:24:36.000Z";
    if(/^\/(zh-cn|zh-tw|ja)\/(solutions|cases)\/[^/]+\/$/.test(path)) return "2026-10-03T23:52:05.000Z";
    if(/^\/en\/solutions\/$/.test(path)) return "2026-10-05";
    if(/^\/zh-cn\/solutions\/$/.test(path)) return "2026-10-04T04:39:57.000Z";
    return baseline;
  };
  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(u=>`<url><loc>${u}</loc><lastmod>${updatedAt(u)}</lastmod><changefreq>monthly</changefreq><priority>${u.split("/").length<=5?"1.0":"0.8"}</priority></url>`).join("")}</urlset>`;
}

export default {
  async fetch(request, env) {
    const url=new URL(request.url);
    if(url.hostname==="www.xiaodu.tech" || url.protocol!=="https:"){
      if(url.hostname==="www.xiaodu.tech") url.hostname="xiaodu.tech";
      url.protocol="https:";
      return Response.redirect(url.toString(),308);
    }
    const path=url.pathname;
    if(path==="/" || path==="/ai-sop") return Response.redirect(new URL("/ai-sop/" + url.search, url),308);
    if(path.startsWith("/ai-sop/")) return aiSop.fetch(request,env,sitePageJsonLd);

    if(path==="/__health") return Response.json({
      ok:true,
      service:"xiaodu-intelligent-website",
      domain:url.hostname,
      protocol:url.protocol,
      version:"redirect-loop-fix-20260930"
    },{headers:{"cache-control":"no-store"}});
    if(path==="/api/inquiry" && request.method==="POST") return handleInquiry(request,env);
    if(path==="/contact" || path==="/contact/" || path==="/inquiry" || path==="/inquiry/") return Response.redirect(`${BASE}/zh-cn/contact/`,301);
    if(path==="/sitemap.xml") return new Response(sitemap(),{headers:{"content-type":"application/xml; charset=utf-8","cache-control":"public, max-age=3600"}});
    if(path==="/robots.txt") {
      const robots = [
        "User-agent: *", "Content-Signal: search=yes, ai-input=yes, ai-train=no", "Allow: /", "Allow: /api/social-image/", "Disallow: /api/", "",
        "User-agent: Googlebot", "User-agent: Googlebot-Image", "User-agent: Bingbot", "User-agent: Slurp", "User-agent: DuckDuckBot", "User-agent: YandexBot", "User-agent: Baiduspider", "User-agent: 360Spider", "User-agent: Sogou web spider", "User-agent: Sogou inst spider", "Allow: /", "Allow: /api/social-image/", "Disallow: /api/", "",
        "User-agent: OAI-SearchBot", "User-agent: ChatGPT-User", "User-agent: Claude-SearchBot", "User-agent: Claude-User", "User-agent: PerplexityBot", "User-agent: Perplexity-User", "User-agent: Applebot", "Allow: /", "Allow: /api/social-image/", "Disallow: /api/", "",
        "User-agent: GPTBot", "User-agent: ClaudeBot", "User-agent: Applebot-Extended", "Disallow: /", "",
        `Sitemap: ${BASE}/sitemap.xml`, ""
      ].join("\n");
      return new Response(robots,{headers:{"content-type":"text/plain; charset=utf-8","cache-control":"public, max-age=300"}});
    }

    const match=path.match(/^\/(zh-cn|zh-tw|en|ja|es|pt|ru)(?:\/(.*))?$/);
    if(!match) return env.ASSETS.fetch(request);

    const lang=match[1], rest=(match[2]||"").replace(/\/+$/,"");
    const dict=await loadDict(env,lang);

    if(!rest) return homePage(request,env,lang,dict);
    if(rest==="contact") return new Response(inquiryPage(lang,dict),{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=600"}});
    if(rest==="inquiry") return Response.redirect(`${BASE}/${lang}/contact/`,301);
    if(rest==="cases") return new Response(casesIndexPage(lang,dict),{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=600"}});
    if(rest==="solutions") return new Response(solutionsIndexPage(lang,dict),{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=600"}});
    if(rest==="industries") return new Response(industriesIndexPage(lang,dict),{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=600"}});
    if(rest===`resources/${AUTOMATION_GUIDE_SLUG}` && AUTOMATION_GUIDE[lang]) return new Response(automationGuidePage(lang,dict),{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=600"}});
    const industryMatch=rest.match(/^industries\/([^/]+)$/);
    if(industryMatch){
      const item=INDUSTRIES.find(x=>x.slug===industryMatch[1]);
      if(item) return new Response(industryPage(lang,dict,item),{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=600"}});
    }

    const solutionMatch=rest.match(/^solutions\/([^/]+)$/);
    if(solutionMatch){
      if(solutionMatch[1]==="ai-sop") return new Response(aiSopPage(lang,dict),{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=600"}});
      if(solutionMatch[1]===WORKSTATION_SLUG) return new Response(workstationPage(lang,dict),{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=600"}});
      const item=SOLUTIONS.find(x=>x.slug===solutionMatch[1]);
      if(item) return new Response(solutionPage(lang,dict,item),{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=600"}});
    }

    const caseMatch=rest.match(/^cases\/([^/]+)$/);
    if(caseMatch){
      const item=CASES.find(x=>x.slug===caseMatch[1]);
      if(item) return new Response(casePage(lang,dict,item),{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=600"}});
    }

    return new Response("Not Found",{status:404,headers:{"content-type":"text/plain; charset=utf-8"}});
  }
};
