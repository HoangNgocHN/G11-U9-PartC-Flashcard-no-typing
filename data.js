// ════════════════════════════════════════════════════════
// FILE: data.js  —  DỮ LIỆU BỘ FLASHCARD
// ════════════════════════════════════════════════════════
// Nhiệm vụ: Chứa toàn bộ dữ liệu của bài học:
//           tiêu đề, danh mục, và danh sách từ vựng.
//
// ĐỂ DÙNG CHO BÀI HỌC MỚI, chỉ sửa file này:
//
//   Bước 1 — Đổi LESSON_INFO:
//     • unitTag  : tên hiển thị trên badge (vd. "CAM 19 · Test 3.2")
//     • title    : tiêu đề lớn của bộ flashcard
//     • subtitle : tên paragraph / phần (vd. "Paragraph 1")
//
//   Bước 2 — Thay allCards bằng từ vựng mới:
//     Mỗi card gồm 5 trường:
//       cat      → danh mục (phải trùng tên với một phần tử trong CATS)
//       type     → nhãn hiển thị trên thẻ (vd. "Noun", "Verb", "Phrase")
//       word     → từ cần học
//       phonetic → phiên âm IPA; để chuỗi rỗng "" nếu không có
//       example  → câu ví dụ; bọc từ cần học bằng <strong>...</strong>
//
//   Bước 3 — Cập nhật CATS nếu cần:
//     Phần tử đầu tiên LUÔN là "All".
//     Thêm/bớt danh mục cho khớp với cat trong allCards.
// ════════════════════════════════════════════════════════

// ── Thông tin tiêu đề ──────────────────────────────────
const LESSON_INFO = {
  unitTag: "UNIT 9 · GRADE 11",
  title: "Social Issues",
  subtitle: "Paragraph C",
};

// ── Danh sách từ vựng ──────────────────────────────────
const allCards = [

  // NOUNS

  {
    cat: "Nouns", type: "Noun", word: "social media", phonetic: "/ˈsəʊʃl ˈmiːdiə/",
    example: "Teenagers use <strong>social media</strong> to share photos."
  },
  {
    cat: "Nouns", type: "Noun", word: "images", phonetic: "/ˈɪmɪdʒɪz/",
    example: "She looks at many <strong>images</strong> on her phone."
  },
  {
    cat: "Nouns", type: "Noun", word: "normal people", phonetic: "",
    example: "<strong>Normal people</strong> are people like you and me, not famous."
  },
  {
    cat: "Nouns", type: "Noun", word: "behaviour", phonetic: "/bɪˈheɪvjə(r)/",
    example: "Good <strong>behaviour</strong> means helping others."
  },
  {
    cat: "Nouns", type: "Noun", word: "physical violence", phonetic: "/ˈfɪzɪkl ˈvaɪələns/",
    example: "Hitting someone is <strong>physical violence</strong>."
  },
  {
    cat: "Nouns", type: "Noun", word: "difference", phonetic: "/ˈdɪfrəns/",
    example: "I see a big <strong>difference</strong> between the two answers."
  },
  {
    cat: "Nouns", type: "Noun", word: "academic pressure", phonetic: "/ˌækəˈdemɪk ˈpreʃə(r)/",
    example: "Many students feel <strong>academic pressure</strong> before exams."
  },
  {
    cat: "Nouns", type: "Noun", word: "family expectations", phonetic: "/ˌekspekˈteɪʃn/",
    example: "His parents have high <strong>family expectations</strong> for him."
  },
  {
    cat: "Nouns", type: "Noun", word: "main reasons", phonetic: "/ˈriːzn/",
    example: "These are the <strong>main reasons</strong> why he is stressed."
  },
  {
    cat: "Nouns", type: "Noun", word: "common issue", phonetic: "/ˈkɒmən ˈɪʃuː/",
    example: "Bullying is a <strong>common issue</strong> for many students."
  },
  {
    cat: "Nouns", type: "Noun", word: "educational centre", phonetic: "/ˌedʒuˈkeɪʃənl ˈsentə(r)/",
    example: "She studies at an <strong>educational centre</strong> after school."
  },
  {
    cat: "Nouns", type: "Noun", word: "survey", phonetic: "/ˈsɜːveɪ/",
    example: "The teacher gives a <strong>survey</strong> to students."
  },
  {
    cat: "Nouns", type: "Noun", word: "secondary school", phonetic: "/ˈsekəndri/",
    example: "He studies at a <strong>secondary school</strong> now."
  },

  // VERBS

  {
    cat: "Verbs", type: "Verb", word: "include", phonetic: "/ɪnˈkluːd/",
    example: "The list <strong>includes</strong> my name."
  },
  {
    cat: "Verbs", type: "Verb", word: "blame", phonetic: "/bleɪm/",
    example: "He <strong>blames</strong> his friend for the mistake."
  },
  {
    cat: "Verbs", type: "Verb", word: "present", phonetic: "/prɪˈzent/",
    example: "She <strong>presents</strong> her project to the class."
  },
  {
    cat: "Verbs", type: "Verb", word: "admit", phonetic: "/ədˈmɪt/",
    example: "He <strong>admits</strong> that he made a mistake."
  },
  {
    cat: "Verbs", type: "Verb", word: "get drunk", phonetic: "/drʌŋk/",
    example: "He <strong>gets drunk</strong> too much at the party."
  },
  {
    cat: "Verbs", type: "Verb", word: "provide", phonetic: "/prəˈvaɪd/",
    example: "The school <strong>provides</strong> books to students."
  },
  {
    cat: "Verbs", type: "Verb", word: "experience", phonetic: "/ɪkˈspɪəriəns/",
    example: "She <strong>experiences</strong> stress during exams."
  },
  {
    cat: "Verbs", type: "Verb", word: "suffer", phonetic: "/ˈsʌfə(r)/",
    example: "He <strong>suffers</strong> from a lot of pain."
  },
  {
    cat: "Verbs", type: "Verb", word: "report a bully", phonetic: "",
    example: "She <strong>reports a bully</strong> to the teacher."
  },
  {
    cat: "Verbs", type: "Verb", word: "make a difference", phonetic: "/ˈdɪfrəns/",
    example: "His help <strong>makes a difference</strong> in her life."
  },
  {
    cat: "Verbs", type: "Verb", word: "spend", phonetic: "/spend/",
    example: "He <strong>spends</strong> time studying every day."
  },
  {
    cat: "Verbs", type: "Verb", word: "revise", phonetic: "/rɪˈvaɪz/",
    example: "She <strong>revises</strong> before the test."
  },
  {
    cat: "Verbs", type: "Verb", word: "be supposed to", phonetic: "",
    example: "You <strong>are supposed to</strong> finish your homework on time."
  },

  // ADJECTIVES

  {
    cat: "Adjectives", type: "Adjective", word: "cool", phonetic: "/kuːl/",
    example: "His new shoes look <strong>cool</strong>."
  },
  {
    cat: "Adjectives", type: "Adjective", word: "fashionable", phonetic: "/ˈfæʃnəbl/",
    example: "She wears <strong>fashionable</strong> clothes."
  },
  {
    cat: "Adjectives", type: "Adjective", word: "safe", phonetic: "/seɪf/",
    example: "This place is <strong>safe</strong> at night."
  },
  {
    cat: "Adjectives", type: "Adjective", word: "dangerous", phonetic: "/ˈdeɪndʒərəs/",
    example: "This road is <strong>dangerous</strong> at night."
  },
  {
    cat: "Adjectives", type: "Adjective", word: "uncommon", phonetic: "/ʌnˈkɒmən/",
    example: "This name is <strong>uncommon</strong> here."
  },
  {
    cat: "Adjectives", type: "Adjective", word: "recent", phonetic: "/ˈriːsnt/",
    example: "This news is very <strong>recent</strong>."
  },

  // ADVERBS

  {
    cat: "Adverbs", type: "Adverb", word: "regularly", phonetic: "/ˈreɡjʊləli/",
    example: "He studies <strong>regularly</strong> after school."
  },
  {
    cat: "Adverbs", type: "Adverb", word: "actually", phonetic: "/ˈæktʃuəli/",
    example: "He is <strong>actually</strong> very kind."
  },
  {
    cat: "Nouns", type: "Phrase", word: "in silence", phonetic: "/ˈsaɪləns/",
    example: "He sits <strong>in silence</strong> in the classroom."
  },

];

// ── Danh mục tab ───────────────────────────────────────
// Phần tử đầu tiên phải luôn là "All".
// Các phần tử còn lại phải khớp với giá trị cat trong allCards.
const CATS = ["All", "Nouns", "Verbs", "Adjectives", "Adverbs"];
