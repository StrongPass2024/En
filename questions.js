// Questions are grouped by difficulty. Correct answers use zero-based indexes.
window.quizLevels = [
  {
    id: "easy", name: "ຂັ້ນເລີ່ມຕົ້ນ", label: "ງ່າຍ", cefr: "A1–A2", icon: "🌱", description: "ຄຳສັບພື້ນຖານ ແລະ ປະໂຫຍກທີ່ໃຊ້ປະຈຳວັນ.", color: "easy",
    questions: [
      { topic: "ປັດຈຸບັນທຳມະດາ", prompt: "My brother ___ to school by bus every day.", choices: ["go", "goes", "going", "is go"], answer: 1, explain: "ເມື່ອໃຊ້ he, she ຫຼື it ໃນປະໂຫຍກປັດຈຸບັນທຳມະດາ, ຄຳກິລິຍາ go ປ່ຽນເປັນ goes." },
      { topic: "ຄຳສັບປະຈຳວັນ", prompt: "Which word means the opposite of “cold”?", choices: ["Warm", "Slow", "Small", "Quiet"], answer: 0, explain: "Warm ໝາຍເຖິງອຸ່ນ ເປັນຄຳທີ່ມີຄວາມໝາຍກົງກັນຂ້າມກັບ cold (ໜາວ)." },
      { topic: "ການໃຊ້ a / an", prompt: "We saw ___ elephant at the zoo.", choices: ["a", "an", "the a", "some"], answer: 1, explain: "ໃຊ້ an ກ່ອນຄຳທີ່ຂຶ້ນຕົ້ນດ້ວຍສຽງສະຫຼະ. Elephant ເລີ່ມດ້ວຍສຽງສະຫຼະ." },
      { topic: "ອະດີດທຳມະດາ", prompt: "Yesterday, I ___ my grandmother.", choices: ["visit", "visits", "visited", "visiting"], answer: 2, explain: "ກິລິຍາປົກກະຕິໃນອະດີດມັກເພີ່ມ -ed: visit ປ່ຽນເປັນ visited." },
      { topic: "ປະໂຫຍກສຸພາບ", prompt: "Someone says, “Thank you!” What is a friendly reply?", choices: ["You’re welcome.", "Good night.", "I’m sorry.", "See you yesterday."], answer: 0, explain: "You’re welcome ເປັນຄຳຕອບທີ່ໃຊ້ໄດ້ທຳມະຊາດ ເມື່ອມີຄົນເວົ້າ Thank you." },
      { topic: "There is / There are", prompt: "___ two books on the desk.", choices: ["There is", "There are", "It are", "They is"], answer: 1, explain: "ໃຊ້ There are ກັບຄຳນາມຫຼາຍກວ່າໜຶ່ງ ເຊັ່ນ two books." }
    ]
  },
  {
    id: "medium", name: "ຂັ້ນປານກາງ", label: "ປານກາງ", cefr: "B1–B2", icon: "🚀", description: "ໄວຍາກອນ, ສຳນວນທີ່ໃຊ້ຈິງ ແລະ ຄວາມໝາຍທີ່ລະອຽດຂຶ້ນ.", color: "medium",
    questions: [
      { topic: "ປັດຈຸບັນສົມບູນ (Present perfect)", prompt: "I ___ this book twice, so I know how it ends.", choices: ["read", "have read", "am reading", "will read"], answer: 1, explain: "Present perfect ເຊື່ອມປະສົບການທີ່ເຄີຍເຮັດແລ້ວ (have read) ກັບສະພາບໃນປັດຈຸບັນ." },
      { topic: "ກິລິຍາວະລີ (Phrasal verbs)", prompt: "The meeting was ___ until Friday because the manager was ill.", choices: ["put off", "put on", "put up", "put out"], answer: 0, explain: "Put off ໝາຍເຖິງເລື່ອນບາງຢ່າງໄປເຮັດໃນເວລາຕໍ່ມາ." },
      { topic: "ເງື່ອນໄຂແບບທີ 1", prompt: "If it ___ tomorrow, we’ll move the picnic indoors.", choices: ["will rain", "rains", "would rain", "rained"], answer: 1, explain: "ໃນປະໂຫຍກເງື່ອນໄຂແບບທີໜຶ່ງ ໃຫ້ໃຊ້ present simple ຫຼັງ if: If it rains…" },
      { topic: "ພາສາທຳມະຊາດ", prompt: "Which sentence sounds most natural?", choices: ["I’m looking forward to see you.", "I look forward seeing you.", "I’m looking forward to seeing you.", "I’m looking forward see you."], answer: 2, explain: "ຫຼັງ look forward to ໃຫ້ໃຊ້ຄຳນາມ ຫຼື ຄຳກິລິຍາຮູບ -ing: to seeing you." },
      { topic: "ປະໂຫຍກສຳພັນ (Relative clauses)", prompt: "That’s the café ___ we first met.", choices: ["which", "where", "who", "whose"], answer: 1, explain: "ໃຊ້ where ເມື່ອກ່າວເຖິງສະຖານທີ່ໃນ relative clause." },
      { topic: "ການເລືອກຄຳ", prompt: "The instructions were so ___ that nobody knew what to do.", choices: ["clear", "confusing", "confused", "certain"], answer: 1, explain: "Confusing ໃຊ້ອະທິບາຍສິ່ງທີ່ເຮັດໃຫ້ຄົນສັບສົນ ຫຼື ບໍ່ແນ່ໃຈ." }
    ]
  },
  {
    id: "hard", name: "ຂັ້ນສູງ", label: "ຍາກ", cefr: "C1–C2", icon: "💎", description: "ຝຶກການໃຊ້ຄຳຢ່າງແມ່ນຍຳ, ໂຄງສ້າງປະໂຫຍກທ້າທາຍ ແລະ ການສື່ສານຢ່າງໝັ້ນໃຈ.", color: "hard",
    questions: [
      { topic: "ການສະຫຼັບຕຳແໜ່ງ (Inversion)", prompt: "Rarely ___ such a convincing argument.", choices: ["I have heard", "have I heard", "I heard", "did I have heard"], answer: 1, explain: "ເມື່ອເລີ່ມປະໂຫຍກດ້ວຍຄຳປະຕິເສດ ເຊັ່ນ rarely, ຕ້ອງສະຫຼັບຕຳແໜ່ງຄຳຊ່ວຍກັບປະທານ: have I heard." },
      { topic: "ຄຳສັບແມ່ນຍຳ", prompt: "The report was praised for its ___ analysis of the issue.", choices: ["superficial", "thorough", "reluctant", "ambiguous"], answer: 1, explain: "Thorough ໝາຍເຖິງລະອຽດ ແລະ ຮອບຄອບ ຈຶ່ງເໝາະກັບບົດວິເຄາະທີ່ໄດ້ຮັບຄຳຊົມ." },
      { topic: "ເງື່ອນໄຂປະສົມ (Mixed conditional)", prompt: "If she had taken the earlier train, she ___ here by now.", choices: ["would be", "will be", "would have been", "is"], answer: 0, explain: "Mixed conditional ເຊື່ອມເຫດການໃນອະດີດກັບຜົນໃນປັດຈຸບັນ: If she had taken…, she would be…" },
      { topic: "ຄວາມໝາຍລະອຽດຂອງຄຳ", prompt: "His apology sounded ___; he seemed to mean every word.", choices: ["perfunctory", "sincere", "tentative", "evasive"], answer: 1, explain: "Sincere ໝາຍເຖິງຈິງໃຈ ແລະ ຊື່ສັດ. ຄຳບອກໃບ້ແມ່ນລາວເບິ່ງຄືເຊື່ອໃນຄຳເວົ້າຂອງຕົນ." },
      { topic: "ປະໂຫຍກເນັ້ນຄວາມ (Cleft sentences)", prompt: "___ the extra practice that improved her pronunciation.", choices: ["It was", "There was", "What was", "That is"], answer: 0, explain: "ໂຄງສ້າງ It was … that … ໃຊ້ເນັ້ນສ່ວນໜຶ່ງຂອງປະໂຫຍກ." },
      { topic: "ຄຳທີ່ມັກໃຊ້ຄູ່ກັນ (Collocations)", prompt: "The committee will ___ a decision after reviewing the evidence.", choices: ["do", "make", "take", "give"], answer: 1, explain: "ຄຳທີ່ໃຊ້ຄູ່ກັນຕາມທຳມະຊາດແມ່ນ make a decision (ຕັດສິນໃຈ)." }
    ]
  }
];
