// Transitional four-experience web library. Individually rewritten challenge prompts;
// remaining legacy cards are NOT represented as fully editorially approved.
const patches = {
  "timed-001": {
    "title": {
      "ar": "كلمة من القلب",
      "en": "A Compliment That Counts"
    },
    "text": {
      "ar": "كل واحد يمدح الثاني بشيء محدد، ويذكر موقف خلاه يلاحظ هالصفة.",
      "en": "Give each other a specific compliment and share a moment that made you notice that quality."
    }
  },
  "timed-002": {
    "title": {
      "ar": "دعوة من عندك",
      "en": "You're Invited"
    },
    "text": {
      "ar": "كل واحد يخترع دعوة لموعد بسيط ويقدمها لشريكه بطريقته.",
      "en": "Invent your own invitation to a simple date and present it to your partner."
    }
  },
  "timed-003": {
    "title": {
      "ar": "ثلاث أشياء حلوة",
      "en": "Three Good Things"
    },
    "text": {
      "ar": "قولوا لبعض ثلاث أشياء صغيرة فرحتكم اليوم.",
      "en": "Tell each other three little things that made you happy today."
    }
  },
  "timed-004": {
    "title": {
      "ar": "سالفة تضحك",
      "en": "A Story Worth Telling"
    },
    "text": {
      "ar": "كل واحد يحكي للثاني موقف مضحك صار له هالأسبوع.",
      "en": "Take turns telling each other a funny story from your week."
    }
  },
  "timed-005": {
    "title": {
      "ar": "أحب فيك هالصفة",
      "en": "More Than Looks"
    },
    "text": {
      "ar": "كل واحد يختار صفة يحبها في شخصية الثاني ويقول ليه.",
      "en": "Tell your partner which quality you love about their personality and why."
    }
  },
  "timed-006": {
    "title": {
      "ar": "رسالة من سطر",
      "en": "Love in One Line"
    },
    "text": {
      "ar": "كل واحد يفكر برسالة حب من سطر واحد ويقولها للثاني.",
      "en": "Come up with a one-line love note and say it to your partner."
    }
  },
  "timed-007": {
    "title": {
      "ar": "صورة بخيالنا",
      "en": "Picture This"
    },
    "text": {
      "ar": "اوصفوا صورة تتمنون تلتقطونها سوا، بكل التفاصيل اللي تتخيلونها.",
      "en": "Describe a photo you would love to take together, including the details you imagine."
    }
  },
  "timed-008": {
    "title": {
      "ar": "موعد من ثلاث تفاصيل",
      "en": "Design a Date"
    },
    "text": {
      "ar": "خططوا لموعد سوا: متى وأين ووش بتسوون؟",
      "en": "Plan a date together: when, where, and what you'd do."
    }
  },
  "timed-009": {
    "title": {
      "ar": "ضحكة من غير كلام",
      "en": "Make Me Laugh"
    },
    "text": {
      "ar": "حاولوا تضحكون بعض بتعابير وجيهكم بدون كلام.",
      "en": "Try making each other laugh using facial expressions alone."
    }
  },
  "timed-010": {
    "title": {
      "ar": "شكر ما ينقال",
      "en": "The Little Things"
    },
    "text": {
      "ar": "اشكروا بعض على شغلتين عادة تمر بدون ما تنتبهون لها.",
      "en": "Thank each other for two things that often go unnoticed."
    }
  },
  "timed-011": {
    "title": {
      "ar": "وش يريحنا",
      "en": "Little Comforts"
    },
    "text": {
      "ar": "كل واحد يذكر شيئين يريحونه بعد يوم متعب، والثاني يسمع.",
      "en": "Share two things that help you unwind after a tiring day."
    }
  },
  "timed-012": {
    "title": {
      "ar": "اسم لليلتنا",
      "en": "Name This Night"
    },
    "text": {
      "ar": "اخترعوا اسم لهالسهرة، واتفقوا على الاسم اللي يعجبكم.",
      "en": "Come up with a name for tonight and choose your favorite together."
    }
  },
  "timed-013": {
    "title": {
      "ar": "من أول حرف",
      "en": "A Name Full of Kindness"
    },
    "text": {
      "ar": "اختاروا حرف من اسم شريككم أو لقبه، واذكروا صفة حلوة تبدأ فيه إن قدرتوا.",
      "en": "Pick a letter from your partner's name or nickname and find a lovely quality starting with it, if you can."
    }
  },
  "timed-014": {
    "title": {
      "ar": "هذا على ذوقك",
      "en": "Picked for You"
    },
    "text": {
      "ar": "كل واحد يرشح للثاني كتاب أو أغنية أو أكلة على ذوقه، ويقول ليه اختارها.",
      "en": "Recommend a book, song, or dish your partner might enjoy, and tell them why."
    }
  },
  "timed-015": {
    "title": {
      "ar": "شي نتحمس له",
      "en": "Something to Look Forward To"
    },
    "text": {
      "ar": "اتفقوا على شيء بسيط تتحمسون تسوونه بكرة.",
      "en": "Find something small you can both look forward to tomorrow."
    }
  },
  "timed-016": {
    "title": {
      "ar": "جلسة أريح",
      "en": "Make Yourself Comfortable"
    },
    "text": {
      "ar": "كل واحد يقترح تغيير بسيط يخلي جلستكم أريح، وجربوا اللي يعجبكم الاثنين.",
      "en": "Suggest one little change to make your evening more comfortable, and try it if you both like it."
    }
  },
  "timed-017": {
    "title": {
      "ar": "بصوت هادي",
      "en": "Soft Words"
    },
    "text": {
      "ar": "إذا ودكم، قولوا لبعض كلام لطيف بصوت هادي ومن غير استعجال.",
      "en": "If you'd both like to, exchange a few kind words in a soft voice."
    }
  },
  "timed-018": {
    "title": {
      "ar": "يد بيد",
      "en": "Hand in Hand"
    },
    "text": {
      "ar": "اسألوا بعض إذا ودكم تمسكون يدين بعض. إذا وافقتوا، اجلسوا سوا على راحتكم.",
      "en": "Ask whether you'd like to hold hands. If you both agree, simply enjoy sitting together."
    }
  },
  "timed-019": {
    "title": {
      "ar": "نداء المطار",
      "en": "Welcome Aboard"
    },
    "text": {
      "ar": "مثّلوا إعلان رحلة خيالية توصل لبيتكم: واحد يعلن الوجهة والثاني يخترع تعليمات مضحكة للركاب.",
      "en": "Pretend you're announcing an imaginary flight home. One names the destination; the other invents funny passenger instructions."
    }
  },
  "timed-020": {
    "title": {
      "ar": "طلعة بدون صرف",
      "en": "A Free Adventure"
    },
    "text": {
      "ar": "خططوا لطلعة حلوة سوا ما تحتاج تصرفون عليها.",
      "en": "Plan an enjoyable outing together that doesn't cost anything."
    }
  },
  "timed-021": {
    "title": {
      "ar": "حماس يشبهك",
      "en": "Catch My Enthusiasm"
    },
    "text": {
      "ar": "إذا ودكم، قلّدوا حماس بعض لشيء تحبونه، بأسلوب لطيف ما يضايق أحد.",
      "en": "If you're both up for it, gently imitate how excited your partner gets about something they love."
    }
  },
  "timed-022": {
    "title": {
      "ar": "أمنية هالأسبوع",
      "en": "A Little Wish"
    },
    "text": {
      "ar": "كل واحد يطلب شيء بسيط يتمناه هالأسبوع، والثاني يقول إذا يناسبه.",
      "en": "Share one small wish for this week and let your partner say whether it works for them."
    }
  },
  "timed-023": {
    "title": {
      "ar": "يوم بكلمتين",
      "en": "Two Words for Today"
    },
    "text": {
      "ar": "اختاروا كلمتين توصف يومكم، وبعدين قولوا لبعض ليه اخترتوها.",
      "en": "Choose two words to describe your day, then explain your picks to each other."
    }
  },
  "timed-024": {
    "title": {
      "ar": "ذكريات لها طعم",
      "en": "A Taste of Our Memories"
    },
    "text": {
      "ar": "تذكروا ثلاث أكلات ترتبط بذكريات حلوة لكم، واحكوا عن وحدة منها.",
      "en": "Think of three foods tied to happy memories and tell the story behind one."
    }
  },
  "timed-025": {
    "title": {
      "ar": "لحن نعرفه",
      "en": "Our Little Tune"
    },
    "text": {
      "ar": "إذا ودكم، دندنوا لحن تعرفونه سوا. مو مهم يطلع مضبوط.",
      "en": "If you're both in the mood, hum a tune you know together. It doesn't have to sound perfect."
    }
  },
  "timed-026": {
    "title": {
      "ar": "أول خطوة",
      "en": "One Small Step"
    },
    "text": {
      "ar": "اختاروا فكرة حلوة اتفقتوا عليها، وحددوا أول خطوة تقدرون تسوونها.",
      "en": "Pick an idea you both like and decide on one small step toward it."
    }
  },
  "timed-027": {
    "title": {
      "ar": "كلمة السر بيننا",
      "en": "Our Secret Phrase"
    },
    "text": {
      "ar": "اخترعوا عبارة خاصة معناها إنكم تحتاجون وقت لبعض.",
      "en": "Invent a private phrase that means you'd like some time together."
    }
  },
  "timed-028": {
    "title": {
      "ar": "أسمعك للآخر",
      "en": "I'm Listening"
    },
    "text": {
      "ar": "كل واحد يحكي عن شيء فرحه، والثاني يسمع لين يخلص بدون مقاطعة.",
      "en": "Take turns sharing something that made you happy while your partner listens without interrupting."
    }
  },
  "timed-029": {
    "title": {
      "ar": "سؤال من اهتمام",
      "en": "Tell Me More"
    },
    "text": {
      "ar": "بعد ما يخلص شريكك سالفته، اسأله سؤال يساعدك تفهمه أكثر.",
      "en": "After your partner finishes their story, ask a question that helps you understand them better."
    }
  },
  "timed-030": {
    "title": {
      "ar": "رسمة في الهوا",
      "en": "Draw It in the Air"
    },
    "text": {
      "ar": "ارسموا شكل بالإصبع في الهوا وخلوا شريككم يخمّن وش هو.",
      "en": "Draw a shape in the air with your finger and let your partner guess what it is."
    }
  },
  "timed-031": {
    "title": {
      "ar": "تفصيل حلو",
      "en": "Notice Something Lovely"
    },
    "text": {
      "ar": "كل واحد يلاحظ تفصيل حلو في المكان اللي أنتم فيه ويوريه للثاني.",
      "en": "Find something lovely in your surroundings and point it out to each other."
    }
  },
  "timed-032": {
    "title": {
      "ar": "رقصة على مزاجنا",
      "en": "A Dance for Two"
    },
    "text": {
      "ar": "إذا وافقتوا الاثنين، جرّبوا رقصة هادية سوا. عادي تختارون تجلسون بدلها.",
      "en": "If you both agree, try a gentle dance together. Sitting together is fine too."
    }
  },
  "timed-033": {
    "title": {
      "ar": "حضن أو جلسة",
      "en": "A Hug or a Quiet Moment"
    },
    "text": {
      "ar": "اسألوا بعض إذا ودكم بحضن. وإذا أحد ما وده، اختاروا جلسة هادية سوا.",
      "en": "Ask if you'd both like a hug. If either of you would rather not, enjoy a quiet moment together."
    }
  },
  "timed-034": {
    "title": {
      "ar": "غزل بطريقتك",
      "en": "Flirt Your Way"
    },
    "text": {
      "ar": "كل واحد يفكر بكلمة غزل على طبيعته ويقولها لشريكه إذا وده.",
      "en": "Come up with a compliment that sounds like you and share it if you'd like."
    }
  },
  "timed-035": {
    "title": {
      "ar": "خريطة طلعتنا",
      "en": "Three Stops"
    },
    "text": {
      "ar": "حددوا ثلاث محطات لمشوار تتمنون تسوونه سوا.",
      "en": "Pick three stops for an outing you'd love to take together."
    }
  },
  "timed-036": {
    "title": {
      "ar": "فوزنا اليوم",
      "en": "Today's Team Win"
    },
    "text": {
      "ar": "تذكروا شيء تعاونتوا فيه اليوم، واحتفلوا فيه ولو كان بسيط.",
      "en": "Think of something you accomplished together today and celebrate it, however small."
    }
  },
  "timed-037": {
    "title": {
      "ar": "انتبهت لك",
      "en": "I Noticed"
    },
    "text": {
      "ar": "كل واحد يذكر تصرف من شريكه حس فيه بالاهتمام وما قال عنه شيء وقتها.",
      "en": "Share a caring gesture you noticed from your partner but haven't mentioned yet."
    }
  },
  "timed-038": {
    "title": {
      "ar": "مفاجأة بلا شراء",
      "en": "A Thoughtful Surprise"
    },
    "text": {
      "ar": "كل واحد يخترع مفاجأة تسعد الثاني بدون ما يشتري شيء.",
      "en": "Think of a surprise that would make your partner happy without buying anything."
    }
  },
  "timed-039": {
    "title": {
      "ar": "وش يناسبك؟",
      "en": "Your Choice"
    },
    "text": {
      "ar": "كل واحد يقترح شيء يريح شريكه ويترك له القرار إذا يبيه أو لا.",
      "en": "Offer your partner something comforting, and let them decide whether they'd like it."
    }
  },
  "timed-040": {
    "title": {
      "ar": "حكاية بالعكس",
      "en": "The Story Backwards"
    },
    "text": {
      "ar": "احكوا رحلة خيالية من النهاية للبداية. كل واحد يضيف جملة لين توصلون لأول خطوة.",
      "en": "Tell an imaginary travel story backwards, taking turns adding a sentence until you reach the beginning."
    }
  },
  "timed-041": {
    "title": {
      "ar": "مشروبات على مزاجنا",
      "en": "The Mood Menu"
    },
    "text": {
      "ar": "اخترعوا قائمة مشروبات بأسماء مضحكة توصف مزاجكم اليوم.",
      "en": "Invent a drink menu with funny names that describe your moods today."
    }
  },
  "timed-042": {
    "title": {
      "ar": "كلمة تصفنا",
      "en": "One Word for Us"
    },
    "text": {
      "ar": "اتفقوا على كلمة توصف أحلى شيء بينكم اليوم.",
      "en": "Agree on one word that captures the best part of being together today."
    }
  },
  "timed-043": {
    "title": {
      "ar": "تحية خاصة",
      "en": "Our Own Greeting"
    },
    "text": {
      "ar": "اخترعوا تحية خاصة بينكم فيها حركة وكلمة.",
      "en": "Invent your own special greeting with a gesture and a word."
    }
  },
  "timed-044": {
    "title": {
      "ar": "نكملها بعدين",
      "en": "A Conversation for Later"
    },
    "text": {
      "ar": "كل واحد يختار سؤال وده يكمل سالفته مع الثاني بعد اللعبة.",
      "en": "Pick a question you'd love to keep talking about after the game."
    }
  },
  "timed-045": {
    "title": {
      "ar": "موعد لنا",
      "en": "Make Room for Us"
    },
    "text": {
      "ar": "اختاروا موعد يناسبكم لجلسة ثانية بدون ما تلزمون أنفسكم إذا الظروف ما سمحت.",
      "en": "Find a time for another evening together, without pressure if plans change."
    }
  },
  "timed-046": {
    "title": {
      "ar": "الوقت الحلو",
      "en": "What Makes It Special"
    },
    "text": {
      "ar": "كل واحد يوصف وش يعني له وقت حلو مع شريكه.",
      "en": "Tell each other what spending quality time together means to you."
    }
  },
  "timed-047": {
    "title": {
      "ar": "أسماء للذكريات",
      "en": "Name Our Memories"
    },
    "text": {
      "ar": "سمّوا ذكريتين حلوة بأسماء خاصة ما يفهمها إلا أنتم.",
      "en": "Give two happy memories nicknames that only the two of you understand."
    }
  },
  "timed-048": {
    "title": {
      "ar": "أكلتنا الجاية",
      "en": "Let's Cook Together"
    },
    "text": {
      "ar": "اتفقوا على أكلة ودكم تجهزونها سوا يوم ثاني.",
      "en": "Choose a meal you'd enjoy making together another day."
    }
  },
  "timed-049": {
    "title": {
      "ar": "قصة من كلمتين",
      "en": "Two Words at a Time"
    },
    "text": {
      "ar": "ألفوا قصة بالتناوب، كل واحد يضيف كلمتين. شوفوا وين توديكم السالفة.",
      "en": "Make up a story together, adding two words per turn. See where it takes you."
    }
  },
  "timed-050": {
    "title": {
      "ar": "وش نسوي الحين؟",
      "en": "Something Spontaneous"
    },
    "text": {
      "ar": "كل واحد يقترح نشاط خفيف تقدرون تسوونه الحين. اختاروا واحد إذا ودكم.",
      "en": "Suggest a little activity you could do right now, and pick one if you're both interested."
    }
  },
  "timed-051": {
    "title": {
      "ar": "شكر بصوتك",
      "en": "Say Thank You"
    },
    "text": {
      "ar": "قولوا لبعض رسالة شكر قصيرة بصوتكم، بدون تسجيلها.",
      "en": "Say a short thank-you message to each other, without recording it."
    }
  },
  "timed-052": {
    "title": {
      "ar": "وجودك يفرق",
      "en": "How You Make Me Feel"
    },
    "text": {
      "ar": "كل واحد يذكر شعور حلو يحسه بوجود شريكه ويقول وش اللي يخليه يحس كذا.",
      "en": "Name a good feeling your partner brings you, and share what makes you feel that way."
    }
  },
  "timed-053": {
    "title": {
      "ar": "من أيام البداية",
      "en": "Back to the Beginning"
    },
    "text": {
      "ar": "تذكروا حركة لطيفة من بداياتكم، وشوفوا إذا ودكم ترجعونها.",
      "en": "Recall a sweet gesture from your early days together and see if you'd like to bring it back."
    }
  },
  "timed-054": {
    "title": {
      "ar": "بكرة أخف",
      "en": "Make Tomorrow Easier"
    },
    "text": {
      "ar": "كل واحد يسأل شريكه عن مساعدة بسيطة تخلي بكرة أخف عليه.",
      "en": "Ask your partner what small thing you could do to make tomorrow easier for them."
    }
  },
  "timed-055": {
    "title": {
      "ar": "قصة بثلاثة أصوات",
      "en": "A Sound-Only Story"
    },
    "text": {
      "ar": "ألفوا قصة بثلاثة أصوات مختلفة بدون كلمات. واحد يبدأ والثاني يكملها.",
      "en": "Make up a story using three different sounds and no words. One of you starts and the other finishes."
    }
  },
  "timed-056": {
    "title": {
      "ar": "ختام على راحتنا",
      "en": "Your Evening, Your Way"
    },
    "text": {
      "ar": "قولوا لبعض وش ودكم تسوون باقي الليلة، واختاروا اللي يناسبكم الاثنين.",
      "en": "Tell each other how you'd like to spend the rest of the evening and choose what feels right for both."
    }
  },
  "story-r1-t1-v1": {
    "title": {
      "ar": "نغيّر الجو",
      "en": "Shake Things Up"
    },
    "text": {
      "ar": "لو سهرتنا صارت مملة، كيف نغيّر الجو؟ كل واحد يختار بالسر، وبعد الكشف جرّبوا فكرة تعجبكم الاثنين.",
      "en": "If the evening starts to drag, how would you liven it up? Choose in secret, then try an idea you both like."
    },
    "options": [
      {
        "id": "a",
        "label": {
          "ar": "نقلّد مذيع أخبار",
          "en": "Pretend we're news anchors"
        }
      },
      {
        "id": "b",
        "label": {
          "ar": "نخترع اسم لسهرتنا",
          "en": "Give tonight a funny name"
        }
      },
      {
        "id": "c",
        "label": {
          "ar": "نتفاهم بالإشارات",
          "en": "Talk using only gestures"
        }
      }
    ]
  },
  "story-r1-t1-v2": {
    "title": {
      "ar": "روبوت في بيتنا",
      "en": "Our Robot Roommate"
    },
    "text": {
      "ar": "لو عندنا روبوت يساعدنا في البيت، وش أغرب مهمة بتعطيه؟ اختاروا بالسر واكشفوا إجاباتكم.",
      "en": "If we had a robot at home, what funny job would you give it? Pick in secret, then compare."
    },
    "options": [
      {
        "id": "a",
        "label": {
          "ar": "يلقى أغراضنا الضايعة",
          "en": "Find everything we lose"
        }
      },
      {
        "id": "b",
        "label": {
          "ar": "يختصر لنا السوالف الطويلة",
          "en": "Give us the short version of every story"
        }
      },
      {
        "id": "c",
        "label": {
          "ar": "يضحك على كل نكتة",
          "en": "Laugh at all our jokes"
        }
      }
    ]
  },
  "story-r1-t1-v3": {
    "title": {
      "ar": "اسم فريقنا",
      "en": "Name Our Team"
    },
    "text": {
      "ar": "لو دخلنا مسابقة سوا، وش بتسمي فريقنا؟ اختاروا بالسر، وبعد الكشف قولوا الاسم بصوت مذيع.",
      "en": "Imagine we're entering a contest together. What would you call our team? Pick secretly, then announce your name like a game-show host."
    },
    "options": [
      {
        "id": "a",
        "label": {
          "ar": "نجرب ونشوف",
          "en": "We'll Figure It Out"
        }
      },
      {
        "id": "b",
        "label": {
          "ar": "آخر لحظة",
          "en": "Last-Minute Legends"
        }
      },
      {
        "id": "c",
        "label": {
          "ar": "عندنا خطة تقريبًا",
          "en": "Sort of a Plan"
        }
      }
    ]
  },
  "story-r1-t2-v1": {
    "title": {
      "ar": "نظرة وتكفي",
      "en": "That Look"
    },
    "text": {
      "ar": "إذا كنا في زيارة، وش أكثر رسالة ممكن توصلها لشريكك بنظرة؟ اختاروا بالسر وبعد الكشف مثّلوا النظرة.",
      "en": "When we're visiting someone, what are you most likely to tell your partner with just a look? Pick in secret, then act it out."
    },
    "options": [
      {
        "id": "a",
        "label": {
          "ar": "يلا نمشي",
          "en": "Ready to leave?"
        }
      },
      {
        "id": "b",
        "label": {
          "ar": "لا تفتح هالسالفة",
          "en": "Not that story!"
        }
      },
      {
        "id": "c",
        "label": {
          "ar": "ذكّرني أقولك بعدين",
          "en": "Remind me to tell you later"
        }
      }
    ]
  },
  "story-r1-t2-v2": {
    "title": {
      "ar": "قوة خارقة على قدنا",
      "en": "Everyday Superpowers"
    },
    "text": {
      "ar": "لو تقدر تختار قوة خارقة تسهّل يومك، وش بتختار؟ خل إجابتك سر لين يختار شريكك.",
      "en": "If you could have one superpower to make everyday life easier, what would it be? Keep your choice secret until your partner picks."
    },
    "options": [
      {
        "id": "a",
        "label": {
          "ar": "ألقى المفاتيح على طول",
          "en": "Never lose my keys"
        }
      },
      {
        "id": "b",
        "label": {
          "ar": "أتذكر ليه دخلت الغرفة",
          "en": "Always remember why I walked into a room"
        }
      },
      {
        "id": "c",
        "label": {
          "ar": "أعرف الساعة بدون جوال",
          "en": "Know the time without checking my phone"
        }
      }
    ]
  },
  "story-r1-t2-v3": {
    "title": {
      "ar": "حنا في المستقبل",
      "en": "Meet Our Future Selves"
    },
    "text": {
      "ar": "تخيلوا قابلنا نفسنا بعد عشرين سنة. وش أول سؤال بتسألونه؟ اختاروا كل واحد لحاله.",
      "en": "Imagine meeting yourselves twenty years from now. What would you ask first? Make your choices separately."
    },
    "options": [
      {
        "id": "a",
        "label": {
          "ar": "أي عادة للحين نسويها؟",
          "en": "What habit have we kept?"
        }
      },
      {
        "id": "b",
        "label": {
          "ar": "وش مغامرة ما توقعناها؟",
          "en": "What adventure surprised us most?"
        }
      },
      {
        "id": "c",
        "label": {
          "ar": "وش الشيء اللي للحين يضحكنا؟",
          "en": "What still makes us laugh?"
        }
      }
    ]
  },
  "story-r1-t3-v1": {
    "title": {
      "ar": "جائزة من بيتنا",
      "en": "Our Own Awards"
    },
    "text": {
      "ar": "لو بتعطي نفسك جائزة مرحة على شيء تسويه في البيت، وش بتكون؟ اختار بالسر وخل شريكك يصفق لك بعد الكشف.",
      "en": "If you could give yourself a funny award for something you do at home, what would it be? Pick secretly and let your partner applaud after the reveal."
    },
    "options": [
      {
        "id": "a",
        "label": {
          "ar": "أفضل تصريفة للتأجيل",
          "en": "Best Excuse to Put Things Off"
        }
      },
      {
        "id": "b",
        "label": {
          "ar": "أفضل حل من راسي",
          "en": "Best On-the-Spot Fix"
        }
      },
      {
        "id": "c",
        "label": {
          "ar": "أفضل تعليق في وقته",
          "en": "Best-Timed Comeback"
        }
      }
    ]
  },
  "story-r1-t3-v2": {
    "title": {
      "ar": "قانون على مزاجنا",
      "en": "Make Your Own Rule"
    },
    "text": {
      "ar": "لو بنخترع قانون مضحك لسوالفنا، وش بتختارون؟ بعد الكشف جرّبوا فكرة إذا عجبتكم الاثنين.",
      "en": "If we made up a silly rule for our conversation, what would it be? Reveal your picks and try one if you both like it."
    },
    "options": [
      {
        "id": "a",
        "label": {
          "ar": "ننادي بعض يا حضرة",
          "en": "Address each other as Your Honor"
        }
      },
      {
        "id": "b",
        "label": {
          "ar": "نرد بثلاث كلمات بس",
          "en": "Reply in just three words"
        }
      },
      {
        "id": "c",
        "label": {
          "ar": "نسوي حركة مع كل جملة",
          "en": "Add a gesture to every sentence"
        }
      }
    ]
  },
  "story-r1-t3-v3": {
    "title": {
      "ar": "مغامرتنا",
      "en": "Partners in Adventure"
    },
    "text": {
      "ar": "لو صرنا أبطال مغامرة، وش الدور اللي يناسبك؟ اختار بدون ما يشوف شريكك.",
      "en": "If we were the heroes of an adventure, what role would you take? Choose without showing your partner."
    },
    "options": [
      {
        "id": "a",
        "label": {
          "ar": "أحل اللغز",
          "en": "Crack the puzzle"
        }
      },
      {
        "id": "b",
        "label": {
          "ar": "أفاوض الحارس",
          "en": "Talk our way past the guard"
        }
      },
      {
        "id": "c",
        "label": {
          "ar": "ألقى طريق ثاني",
          "en": "Find another way in"
        }
      }
    ]
  },
  "story-r1-t4-v1": {
    "title": {
      "ar": "بدون كلام",
      "en": "No Words Needed"
    },
    "text": {
      "ar": "كيف تقول لشريكك إنك مبسوط معه بدون كلام؟ اختاروا بالسر وبعد الكشف ورّوا بعض.",
      "en": "How would you show your partner you're having a great time without saying a word? Pick in secret, then show each other."
    },
    "options": [
      {
        "id": "a",
        "label": {
          "ar": "إشارة خاصة بيننا",
          "en": "Our own little hand signal"
        }
      },
      {
        "id": "b",
        "label": {
          "ar": "تعابير وجه مضحكة",
          "en": "A funny facial expression"
        }
      },
      {
        "id": "c",
        "label": {
          "ar": "أرسم شيء في الهواء",
          "en": "Draw something in the air"
        }
      }
    ]
  },
  "story-r1-t4-v2": {
    "title": {
      "ar": "نجوم البرنامج",
      "en": "Our Own Show"
    },
    "text": {
      "ar": "لو قدمنا برنامج سوا، وش الفقرة اللي بتختارها؟ بعد الكشف اخترعوا لها اسم.",
      "en": "If we hosted a show together, what segment would you choose? Reveal your picks and give the segment a name."
    },
    "options": [
      {
        "id": "a",
        "label": {
          "ar": "نصيحة مضحكة من تجربتنا",
          "en": "A funny lesson we've learned"
        }
      },
      {
        "id": "b",
        "label": {
          "ar": "نكمل كلام بعض",
          "en": "Finish each other's sentences"
        }
      },
      {
        "id": "c",
        "label": {
          "ar": "نسوي إعلان لشيء عادي",
          "en": "Make an ad for something ordinary"
        }
      }
    ]
  },
  "story-r1-t4-v3": {
    "title": {
      "ar": "لقطة من يومنا",
      "en": "The Missing Scene"
    },
    "text": {
      "ar": "لو يومنا صار فيلم، وش اللقطة المضحكة اللي بتضيفها؟ اختاروا بالسر وبعدين احكوا اللقطة لبعض.",
      "en": "If our day were a movie, what funny scene would you add? Pick in secret, then tell each other how it goes."
    },
    "options": [
      {
        "id": "a",
        "label": {
          "ar": "بحث درامي عن غرض ضايع",
          "en": "A dramatic search for something lost"
        }
      },
      {
        "id": "b",
        "label": {
          "ar": "خطة تغيّرت فجأة",
          "en": "A plan that goes hilariously off track"
        }
      },
      {
        "id": "c",
        "label": {
          "ar": "سوء فهم انتهى بضحكة",
          "en": "A misunderstanding we laughed about"
        }
      }
    ]
  },
  "mind-001": {
    "title": {
      "ar": "ارتجال على المسرح",
      "en": "On the Spot"
    },
    "text": {
      "ar": "لو طلبوا مني أقدم فقرة على المسرح فجأة، وش أول شي بسويه؟",
      "en": "If I were suddenly asked to entertain an audience, what would I do first?"
    },
    "options": [
      {
        "id": "a",
        "label": {
          "ar": "أحكي موقف صار لي",
          "en": "Tell a story from my life"
        }
      },
      {
        "id": "b",
        "label": {
          "ar": "أطلب أحد يساعدني",
          "en": "Ask for a volunteer"
        }
      },
      {
        "id": "c",
        "label": {
          "ar": "أسأل الجمهور سؤال",
          "en": "Ask the audience a question"
        }
      }
    ]
  },
  "mind-025": {
    "title": {
      "ar": "لحظة عفوية",
      "en": "Something Spontaneous"
    },
    "text": {
      "ar": "لو ودنا نسوي شي عفوي سوا، وش غالبًا بختار؟",
      "en": "If we felt like doing something spontaneous together, what would I pick?"
    }
  },
  "mind-048": {
    "text": {
      "ar": "لو أخذنا استراحة سوا، وش غالبًا بختار نسوي؟",
      "en": "If we took a break together, what would I choose to do?"
    }
  },
  "afterhours-003": {
    "title": {
      "ar": "هدوء بيننا",
      "en": "A Quiet Moment"
    },
    "text": {
      "ar": "إذا ودكم، اجلسوا بهدوء بدون كلام أو أي مهمة. بعدها كل واحد يقول إذا وده يكمل السهرة أو يختمها.",
      "en": "If you'd both like to, enjoy a quiet moment with nothing to do. Then share whether you'd rather continue or call it a night."
    }
  },
  "afterhours-051": {
    "title": {
      "ar": "وقت لنا",
      "en": "Time for Us"
    },
    "text": {
      "ar": "لو لقينا وقت لنا قبل ننشغل، وش ودك نسوي فيه سوا؟",
      "en": "If we had some time to ourselves before life got busy, how would you like to spend it?"
    }
  },
  "mind-002": {
    "text": {
      "ar": "لو عندنا ساعة نطلع فيها سوا، وين غالبًا بختار نروح؟",
      "en": "If we had an hour to go out together, where would I choose to go?"
    }
  },
  "mind-003": {
    "text": {
      "ar": "إذا صحيت في يوم إجازة وأنا مرتاح، وش أول شي ودي أسويه؟",
      "en": "If I woke up feeling rested on a day off, what would I do first?"
    }
  },
  "mind-004": {
    "text": {
      "ar": "وش المفاجأة البسيطة اللي بتفرحني أكثر اليوم؟",
      "en": "Which little surprise would make me happiest today?"
    }
  },
  "mind-005": {
    "text": {
      "ar": "وش الأجواء اللي غالبًا بختارها لجلستنا سوا؟",
      "en": "What kind of setting would I choose for our time together?"
    }
  },
  "mind-006": {
    "text": {
      "ar": "أي موقف محرج بسيط صار لي ممكن أضحك عليه حتى بعد فترة؟",
      "en": "Which harmless embarrassing moment of mine would I still laugh about later?"
    },
    "title": {
      "ar": "موقف نضحك عليه",
      "en": "A Story to Laugh About"
    },
    "options": [
      {
        "id": "a",
        "label": {
          "ar": "كلمة نطقتها غلط",
          "en": "A word I mispronounced"
        }
      },
      {
        "id": "b",
        "label": {
          "ar": "خطة تحمست لها بزيادة",
          "en": "A plan I got carried away with"
        }
      },
      {
        "id": "c",
        "label": {
          "ar": "توقع كنت واثق منه وطلع غلط",
          "en": "A prediction I got completely wrong"
        }
      }
    ]
  },
  "mind-007": {
    "text": {
      "ar": "وش الخطة اللي بتفرحني أكثر في نهاية الأسبوع الجاي؟",
      "en": "Which plan would I enjoy most next weekend?"
    }
  },
  "mind-008": {
    "text": {
      "ar": "وإحنا نرتب البيت سوا، وش أحب أسمع؟",
      "en": "What would I enjoy listening to while we tidy up together?"
    }
  },
  "mind-009": {
    "text": {
      "ar": "لو بنسافر عشان نروق، وش الوجهة اللي بختارها؟",
      "en": "If we went away to unwind, where would I want to go?"
    }
  },
  "mind-010": {
    "text": {
      "ar": "وش الطريقة اللي أحب شريكي يختار فيها هديتي؟",
      "en": "How would I like my partner to choose my gift?"
    }
  },
  "mind-011": {
    "text": {
      "ar": "لو كان علي ملصق تعليمات مضحك، وش العبارة اللي بختارها؟",
      "en": "If I came with a funny instruction label, which line would I choose?"
    },
    "title": {
      "ar": "ملصق تعليمات عني",
      "en": "My Instruction Label"
    },
    "options": [
      {
        "id": "a",
        "label": {
          "ar": "يحتاج وقت يصحصح",
          "en": "Give me time to wake up"
        }
      },
      {
        "id": "b",
        "label": {
          "ar": "يغير السالفة إذا تحمس",
          "en": "May change the subject when excited"
        }
      },
      {
        "id": "c",
        "label": {
          "ar": "يستوعب النكتة بعد شوي",
          "en": "May get the joke a little late"
        }
      }
    ]
  },
  "mind-012": {
    "text": {
      "ar": "إذا دخلنا مكان جديد، وش أول تفصيل غالبًا بلاحظه؟",
      "en": "When we walk into a new place, what would I notice first?"
    }
  },
  "mind-013": {
    "text": {
      "ar": "إذا جاني تحدي ما قد جربته، وش غالبًا بتكون أول ردة فعل لي؟",
      "en": "If I faced a challenge I had never tried, how would I react first?"
    }
  },
  "mind-014": {
    "text": {
      "ar": "وش الطريقة اللي أحب شريكي يعزمني فيها على موعد؟",
      "en": "How would I like my partner to invite me on a date?"
    }
  },
  "mind-015": {
    "text": {
      "ar": "إذا احتجت أروق، وش أكثر شي يناسبني؟",
      "en": "When I need to unwind, what suits me best?"
    }
  },
  "mind-016": {
    "text": {
      "ar": "وش الصورة اللي ودي نحطها خلفية لجوالاتنا؟",
      "en": "What photo would I choose for our phone wallpapers?"
    },
    "options": [
      {
        "id": "a",
        "label": {
          "ar": "صورة لنا",
          "en": "A photo of us"
        }
      },
      {
        "id": "b",
        "label": {
          "ar": "مكان نحبه",
          "en": "A place we love"
        }
      },
      {
        "id": "c",
        "label": {
          "ar": "صورة من مناسبة حلوة",
          "en": "A photo from a special occasion"
        }
      }
    ]
  },
  "mind-017": {
    "text": {
      "ar": "أي إنجاز بسيط بستانس أكثر لو احتفلت فيه؟",
      "en": "Which small achievement would I most enjoy celebrating?"
    }
  },
  "mind-018": {
    "text": {
      "ar": "لو شريكي بيعلمني مهارة جديدة، وش الطريقة اللي تناسبني؟",
      "en": "If my partner taught me a new skill, how would I prefer to learn?"
    }
  },
  "mind-019": {
    "text": {
      "ar": "وش أكثر شي يشجعني أجرب هواية جديدة مع شريكي؟",
      "en": "What would encourage me to try a new hobby with my partner?"
    }
  },
  "mind-020": {
    "text": {
      "ar": "وش الرسالة اللي بتفرحني لو وصلتني من شريكي بنص اليوم؟",
      "en": "Which message from my partner would brighten my day?"
    }
  },
  "mind-021": {
    "text": {
      "ar": "إذا لعبنا لعبة جديدة، وش أسلوبي غالبًا؟",
      "en": "How do I usually approach a new game?"
    }
  },
  "mind-022": {
    "text": {
      "ar": "لو وصلتني رسالة من نفسي قبل خمس سنوات، وش أتمنى ألقى فيها؟",
      "en": "If I received a note from my past self, written five years ago, what would I hope it said?"
    }
  },
  "mind-023": {
    "text": {
      "ar": "لو صار عندي ساعة زيادة اليوم، وش بسوي فيها؟",
      "en": "If I had an extra hour today, how would I spend it?"
    },
    "title": {
      "ar": "ساعة زيادة",
      "en": "An Extra Hour"
    }
  },
  "mind-024": {
    "text": {
      "ar": "إذا رجعت البيت، وش أكثر شي يفرحني في استقبال شريكي لي؟",
      "en": "When I come home, what kind of welcome would make me happiest?"
    }
  },
  "mind-026": {
    "text": {
      "ar": "إذا احتجنا نشتري غرض للبيت، وش أحب نسوي أول؟",
      "en": "If we needed to buy something for our home, what would I want to do first?"
    }
  },
  "mind-027": {
    "text": {
      "ar": "وش العادة اللي ودي نضيفها لصباحنا؟",
      "en": "Which habit would I love to add to our mornings?"
    }
  },
  "mind-028": {
    "text": {
      "ar": "وش أكثر شي أتمناه هالأسبوع؟",
      "en": "What would I most like this week?"
    }
  },
  "mind-029": {
    "text": {
      "ar": "كيف أحب شريكي يذكرني بموعد مهم؟",
      "en": "How would I like my partner to remind me about an important appointment?"
    },
    "options": [
      {
        "id": "a",
        "label": {
          "ar": "رسالة قبل الموعد",
          "en": "A message ahead of time"
        }
      },
      {
        "id": "b",
        "label": {
          "ar": "تقويم مشترك",
          "en": "A shared calendar"
        }
      },
      {
        "id": "c",
        "label": {
          "ar": "تذكير لطيف في نفس اليوم",
          "en": "A gentle reminder on the day"
        }
      }
    ]
  },
  "mind-030": {
    "text": {
      "ar": "لو صار خطأ في حجز طلعتنا، وش غالبًا بسوي أول؟",
      "en": "If something went wrong with our booking, what would I do first?"
    },
    "title": {
      "ar": "إذا لخبطنا الحجز",
      "en": "When Plans Go Wrong"
    }
  },
  "mind-031": {
    "text": {
      "ar": "وش أكثر شي يونسني في السفر بالسيارة؟",
      "en": "What do I enjoy most on a road trip?"
    }
  },
  "mind-032": {
    "text": {
      "ar": "إذا صار لنا موقف يضحك، مين أتوقع بيحكي السالفة أول؟",
      "en": "If something funny happened to us, who would I expect to tell the story first?"
    },
    "options": [
      {
        "id": "a",
        "label": {
          "ar": "الزوج",
          "en": "The husband"
        }
      },
      {
        "id": "b",
        "label": {
          "ar": "الزوجة",
          "en": "The wife"
        }
      },
      {
        "id": "c",
        "label": {
          "ar": "نحكيها سوا",
          "en": "We tell it together"
        }
      }
    ]
  },
  "mind-033": {
    "text": {
      "ar": "وش أسلوب الطلعات اللي يناسبني أكثر؟",
      "en": "What kind of outing suits me best?"
    }
  },
  "mind-034": {
    "text": {
      "ar": "إذا تعبت على شغلة، وش الرد اللي يفرحني من شريكي؟",
      "en": "After I've worked hard on something, what response from my partner would mean the most?"
    }
  },
  "mind-035": {
    "text": {
      "ar": "وش ودي نضيف لركن جلستنا في البيت؟",
      "en": "What would I add to our favorite spot at home?"
    }
  },
  "mind-036": {
    "text": {
      "ar": "إذا عندنا زيارة مو مخططين لها، وش أهم شي بالنسبة لي قبلها؟",
      "en": "Before an unexpected visit, what would matter most to me?"
    }
  },
  "mind-037": {
    "text": {
      "ar": "كيف أحب نحتفظ بذكرى طلعة حلوة؟",
      "en": "How would I like us to remember a lovely outing?"
    }
  },
  "mind-038": {
    "text": {
      "ar": "إذا فاجأني شريكي بشي حلو، وش غالبًا أول ردة فعل لي؟",
      "en": "How do I usually react first to a lovely surprise from my partner?"
    }
  },
  "mind-039": {
    "text": {
      "ar": "إذا حققت إنجاز، كيف أحب نحتفل فيه؟",
      "en": "How would I like us to celebrate one of my achievements?"
    }
  },
  "mind-040": {
    "text": {
      "ar": "لو بنخترع كلمة سر مضحكة عشان نغير موضوع السالفة، وش غالبًا بختار؟",
      "en": "If we invented a funny code word to change the subject, what would I choose?"
    },
    "title": {
      "ar": "كلمة السر",
      "en": "Our Code Word"
    }
  },
  "mind-041": {
    "text": {
      "ar": "وش المهارة الجديدة اللي غالبًا بتحمس أتعلمها؟",
      "en": "Which new skill would I be most excited to learn?"
    }
  },
  "mind-042": {
    "text": {
      "ar": "إذا حكيت لشريكي عن يومي، وش أكثر شي أحتاجه منه؟",
      "en": "When I tell my partner about my day, what do I need most from them?"
    },
    "options": [
      {
        "id": "a",
        "label": {
          "ar": "يسمعني",
          "en": "Just listen"
        }
      },
      {
        "id": "b",
        "label": {
          "ar": "يعطيني رأيه",
          "en": "Offer advice"
        }
      },
      {
        "id": "c",
        "label": {
          "ar": "يسألني أكثر",
          "en": "Ask me more about it"
        }
      }
    ]
  },
  "mind-043": {
    "text": {
      "ar": "متى يهمني أكثر إن شريكي يفهمني بدون ما أشرح كثير؟",
      "en": "When would it matter most to me to feel understood without explaining much?"
    },
    "title": {
      "ar": "تفهمني بدون شرح",
      "en": "Understood Without Words"
    }
  },
  "mind-044": {
    "text": {
      "ar": "لو صار لي خبر حلو، كيف غالبًا بوصله لشريكي؟",
      "en": "If I got good news, how would I most likely tell my partner?"
    }
  },
  "mind-045": {
    "text": {
      "ar": "وش أكثر شي يخليني أرتاح في السفر؟",
      "en": "What makes traveling feel most relaxing to me?"
    },
    "title": {
      "ar": "سفر على راحتي",
      "en": "A Relaxing Trip"
    }
  },
  "mind-046": {
    "text": {
      "ar": "لو اقترح شريكي نطلع الحين، وش أول سؤال غالبًا بسأله؟",
      "en": "If my partner suggested going out right now, what would I ask first?"
    }
  },
  "mind-047": {
    "text": {
      "ar": "وش نوع الألعاب اللي أستانس فيها أكثر مع شريكي؟",
      "en": "Which kind of game do I enjoy most with my partner?"
    }
  },
  "mind-049": {
    "text": {
      "ar": "وش أكثر طريقة أحس فيها إن شريكي يقدر اللي أسويه؟",
      "en": "How do I most like my partner to show appreciation for what I do?"
    }
  },
  "mind-050": {
    "text": {
      "ar": "إذا سولفنا عن يومنا، وش أحب نركز عليه؟",
      "en": "When we talk about our day, what do I like us to focus on?"
    }
  },
  "mind-051": {
    "text": {
      "ar": "لو بنسافر يومين، وش الشي اللي غالبًا بزيد منه في شنطتي؟",
      "en": "If we packed for a two-day trip, what would I probably pack too much of?"
    },
    "title": {
      "ar": "شنطتي للسفر",
      "en": "What's in My Bag?"
    }
  },
  "mind-052": {
    "text": {
      "ar": "وش الصوت اللي ممكن يرجع لي ذكرى حلوة بسرعة؟",
      "en": "Which sound is most likely to bring back a happy memory for me?"
    },
    "title": {
      "ar": "صوت يرجع الذكرى",
      "en": "Sounds Like a Memory"
    }
  },
  "mind-053": {
    "text": {
      "ar": "في ليلة باردة، وش العشاء اللي غالبًا بختاره؟",
      "en": "On a cold evening, what would I most likely choose for dinner?"
    }
  },
  "mind-054": {
    "text": {
      "ar": "إذا عندنا أكثر من طريق لنفس المكان، وش الطريق اللي بختاره؟",
      "en": "If there were several routes to the same place, which would I choose?"
    },
    "options": [
      {
        "id": "a",
        "label": {
          "ar": "الأسرع",
          "en": "The quickest"
        }
      },
      {
        "id": "b",
        "label": {
          "ar": "الأحلى مناظر",
          "en": "The most scenic"
        }
      },
      {
        "id": "c",
        "label": {
          "ar": "الأقل زحمة",
          "en": "The least traffic"
        }
      }
    ]
  },
  "mind-055": {
    "text": {
      "ar": "كيف أحب نبدأ يوم السفر؟",
      "en": "How do I like us to start a travel day?"
    }
  },
  "mind-056": {
    "text": {
      "ar": "إذا شريكي بيختار شي يخصه، متى أحب يسألني عن رأيي؟",
      "en": "When my partner is making a personal choice, when would I like them to ask my opinion?"
    },
    "title": {
      "ar": "متى تسألني؟",
      "en": "When to Ask Me"
    },
    "options": [
      {
        "id": "a",
        "label": {
          "ar": "من البداية",
          "en": "Right from the start"
        }
      },
      {
        "id": "b",
        "label": {
          "ar": "إذا احتار بين خيارين",
          "en": "When deciding between two options"
        }
      },
      {
        "id": "c",
        "label": {
          "ar": "بعد ما يقرر",
          "en": "After making the decision"
        }
      }
    ]
  },
  "afterhours-001": {
    "title": {
      "ar": "وقتنا الحين",
      "en": "Time for Each Other"
    },
    "text": {
      "ar": "اتفقوا على شي يشغلكم وتقدرون تبعدونه عن جلستكم، وبعدين رحبوا ببعض بكلمة حلوة.",
      "en": "Choose one distraction to put aside, then welcome each other with a few warm words."
    }
  },
  "afterhours-002": {
    "title": {
      "ar": "كلمة نختم فيها",
      "en": "A Sweet Goodbye to Tonight"
    },
    "text": {
      "ar": "لو بتختم سهرتنا بكلمة حلوة، وش بتقول؟ خلها من كلامك المعتاد.",
      "en": "If you could end tonight with a few sweet words, what would you say? Make them sound like you."
    }
  },
  "afterhours-004": {
    "title": {
      "ar": "مدح من نوع ثاني",
      "en": "More Than Looks"
    },
    "text": {
      "ar": "وش المجاملة اللي ودك تسمعها مني عن شخصيتك الليلة؟",
      "en": "What compliment about your personality would you love to hear from me tonight?"
    }
  },
  "afterhours-005": {
    "title": {
      "ar": "أعبر لك عن إعجابي",
      "en": "How I Admire You"
    },
    "text": {
      "ar": "كيف تحب أعبر عن إعجابي فيك بطريقة تفرحك وتريحك؟",
      "en": "How would you like me to show my admiration in a way that makes you feel good?"
    }
  },
  "afterhours-006": {
    "title": {
      "ar": "على مزاجنا الليلة",
      "en": "Our Kind of Evening"
    },
    "text": {
      "ar": "كل واحد يقول وش يفضل لختام الليلة: سالفة أخيرة أو جلسة هادية بدون كلام. اختاروا اللي يناسبكم الاثنين.",
      "en": "Would you rather end tonight with one more conversation or some quiet company? Share your preferences and find what works for both of you."
    }
  },
  "afterhours-007": {
    "title": {
      "ar": "أمنية رومانسية",
      "en": "A Little Romantic Wish"
    },
    "text": {
      "ar": "وش اللفتة الرومانسية البسيطة اللي ودك أبادرك فيها الحين؟",
      "en": "What little romantic gesture would you love from me right now?"
    }
  },
  "afterhours-008": {
    "title": {
      "ar": "غزل يخصك",
      "en": "Flirting That Feels Personal"
    },
    "text": {
      "ar": "وش يخلي كلام الغزل يحسسك إنه لك أنت بالذات؟",
      "en": "What makes a compliment feel like it was meant especially for you?"
    }
  },
  "afterhours-009": {
    "title": {
      "ar": "همسة حلوة",
      "en": "A Sweet Whisper"
    },
    "text": {
      "ar": "إذا ودكم الاثنين، كل واحد يهمس للثاني بجملة حب من عنده.",
      "en": "If you're both comfortable, whisper a few loving words to each other."
    }
  },
  "afterhours-010": {
    "title": {
      "ar": "لقانا بعد الغياب",
      "en": "Together Again"
    },
    "text": {
      "ar": "وش أكثر شي تحبه في لقانا بعد ما نغيب عن بعض؟",
      "en": "What do you love most about seeing each other after time apart?"
    }
  },
  "afterhours-011": {
    "title": {
      "ar": "نخليها لبكرة",
      "en": "Leave It for Tomorrow"
    },
    "text": {
      "ar": "إذا ودكم، كل واحد يذكر شغلة يقدر يأجل التفكير فيها لبكرة، وشي حلو وده يستمتع فيه الحين. اسمعوا بعض بدون ما تحاولون تحلون المشكلة.",
      "en": "If you'd like, share one concern you can leave until tomorrow and something you'd like to enjoy right now. Just listen, without trying to fix anything."
    }
  },
  "afterhours-012": {
    "title": {
      "ar": "حضن أو جلسة",
      "en": "A Hug or Quiet Company"
    },
    "text": {
      "ar": "اسألوا بعض إذا ودكم بحضن أو جلسة قريبة. كل واحد يختار اللي يناسبه بدون ما يحتاج يبرر.",
      "en": "Ask whether you'd prefer a hug or sitting close. Neither of you needs to explain your choice."
    }
  },
  "afterhours-013": {
    "title": {
      "ar": "راحتك تهمني",
      "en": "Make Yourself Comfortable"
    },
    "text": {
      "ar": "وش التفصيل اللي ودك نغيره في أجواء الليلة عشان ترتاح أكثر؟ اسمعوا رغبة بعض بدون تبرير.",
      "en": "What could we change about tonight's setting to help you feel more comfortable? Hear each other out without asking for an explanation."
    }
  },
  "afterhours-014": {
    "title": {
      "ar": "أنت قدامي",
      "en": "Here With You"
    },
    "text": {
      "ar": "وش أول تفصيل يلفت نظرك فيني وإحنا جالسين سوا بهدوء؟",
      "en": "What's the first thing you notice about me when we're quietly sitting together?"
    }
  },
  "afterhours-015": {
    "title": {
      "ar": "دعوة من القلب",
      "en": "An Invitation for Two"
    },
    "text": {
      "ar": "وش الدعوة الرومانسية اللي ودك أفاجئك فيها قريب؟",
      "en": "What romantic invitation would you love me to surprise you with?"
    }
  },
  "afterhours-016": {
    "title": {
      "ar": "الراحة أول",
      "en": "Comfort Comes First"
    },
    "text": {
      "ar": "إذا اقترحت عليك فكرة رومانسية جديدة، وش يخليك ترتاح لها؟",
      "en": "When I suggest something romantic we haven't tried before, what helps you feel at ease?"
    }
  },
  "afterhours-017": {
    "title": {
      "ar": "بيننا إشارة",
      "en": "Our Little Signal"
    },
    "text": {
      "ar": "كيف نقدر نقول لبعض إننا ودنا بوقت خاص، بدون ما نضطر نخمن؟",
      "en": "How can we let each other know we'd like some private time without leaving the other person guessing?"
    }
  },
  "afterhours-018": {
    "title": {
      "ar": "غزلك على طريقتك",
      "en": "That's So You"
    },
    "text": {
      "ar": "وش أكثر شي تحبه في طريقتي وأنا أغازلك؟",
      "en": "What do you love most about the way I flirt with you?"
    }
  },
  "afterhours-019": {
    "title": {
      "ar": "بداية حلوة",
      "en": "A Lovely Start"
    },
    "text": {
      "ar": "وش البداية الرومانسية اللي ودك نبدأ فيها سهرتنا الجاية؟",
      "en": "How would you love us to begin our next romantic evening?"
    }
  },
  "afterhours-020": {
    "title": {
      "ar": "مكان يشبهنا",
      "en": "Imagine Our Own Place"
    },
    "text": {
      "ar": "تخيلوا إن هالليلة مكان مريح. كل واحد يضيف تفصيل يحبه: لون، ريحة، صوت أو منظر.",
      "en": "Imagine tonight as a cozy place. Take turns adding a detail you love: a color, a scent, a sound, or a view."
    }
  },
  "afterhours-021": {
    "title": {
      "ar": "جلسة على راحتنا",
      "en": "Close and Comfortable"
    },
    "text": {
      "ar": "وش طريقة الجلسة اللي تخليك تحس بالقرب مني وأنت مرتاح؟",
      "en": "How do you like us to sit together when you want to feel close and comfortable?"
    }
  },
  "afterhours-022": {
    "title": {
      "ar": "على طبيعتي معك",
      "en": "Myself With You"
    },
    "text": {
      "ar": "متى تحس إنك تقدر تكون على طبيعتك معي أكثر شي؟",
      "en": "When do you feel most free to be yourself around me?"
    }
  },
  "afterhours-023": {
    "title": {
      "ar": "غزل من البدايات",
      "en": "Words From Our Early Days"
    },
    "text": {
      "ar": "وش كلمة كنت أقولها لك في بداياتنا وودك تسمعها مني الليلة؟",
      "en": "What did I used to say when we first got together that you'd love to hear again tonight?"
    }
  },
  "afterhours-024": {
    "title": {
      "ar": "اهتمام على ذوقك",
      "en": "Thoughtful Little Details"
    },
    "text": {
      "ar": "وش الشي البسيط اللي أقدر أسويه عشان تكون ليلتنا أريح لك؟",
      "en": "What little thing could I do to make tonight more relaxing for you?"
    }
  },
  "afterhours-025": {
    "title": {
      "ar": "فهمتك صح؟",
      "en": "Did I Get That Right?"
    },
    "text": {
      "ar": "كل واحد يشارك شعور حلو يحسه في علاقتكم، والثاني يعبر عنه بكلماته عشان يتأكد إنه فهمه صح.",
      "en": "Share one good feeling about your relationship. Your partner then puts it into their own words to make sure they understood you."
    }
  },
  "afterhours-026": {
    "title": {
      "ar": "إعجاب يتجدد",
      "en": "Falling for You Again"
    },
    "text": {
      "ar": "وش التصرف البسيط اللي أسويه ويجدد إعجابك فيني؟",
      "en": "What little thing do I do that makes you fall for me all over again?"
    }
  },
  "afterhours-027": {
    "title": {
      "ar": "ابتسامة مخفية",
      "en": "The Smile I Missed"
    },
    "text": {
      "ar": "تتذكر موقف غازلتك فيه وفرحت أكثر مما بينت لي؟ احكه لي إذا ودك.",
      "en": "Can you remember a time my flirting made you happier than you let on? Tell me about it if you'd like."
    }
  },
  "afterhours-028": {
    "title": {
      "ar": "أمنية نرتب لها",
      "en": "Something to Look Forward To"
    },
    "text": {
      "ar": "وش اللفتة العاطفية اللي تتمناها وودك نرتب لها وقت سوا؟",
      "en": "What affectionate little wish would you like us to make time for together?"
    }
  },
  "afterhours-029": {
    "title": {
      "ar": "الدلع على ذوقك",
      "en": "Feeling Cherished"
    },
    "text": {
      "ar": "وش أسوي عشان تحس إني أدلعك وأهتم فيك بالطريقة اللي تحبها؟",
      "en": "What makes you feel especially cherished and cared for by me?"
    }
  },
  "afterhours-030": {
    "title": {
      "ar": "متى تحب المبادرة؟",
      "en": "When the Moment Feels Right"
    },
    "text": {
      "ar": "متى يكون مزاجك مناسب أكثر لمبادرة رومانسية مني؟",
      "en": "When are you usually most in the mood for a romantic gesture from me?"
    }
  },
  "afterhours-031": {
    "title": {
      "ar": "رسالة مني لك",
      "en": "A Note From Me"
    },
    "text": {
      "ar": "لو كتبت لك رسالة حب، وش الشعور اللي ودك توصلك إياه؟",
      "en": "If I wrote you a love note, what would you want it to make you feel?"
    }
  },
  "afterhours-032": {
    "title": {
      "ar": "شوق بدون كلام كثير",
      "en": "Missing You Quietly"
    },
    "text": {
      "ar": "كيف تحب أعبر عن شوقي لك إذا ما ودك بكلام كثير؟",
      "en": "How would you like me to show I miss you when you're not in the mood for many words?"
    }
  },
  "afterhours-033": {
    "title": {
      "ar": "أسألك قبل أبادر",
      "en": "Ask Me First"
    },
    "text": {
      "ar": "وش لفتة حنان تفضل أسألك عنها قبل أبادر فيها؟",
      "en": "What affectionate gesture would you prefer me to ask about first?"
    }
  },
  "afterhours-034": {
    "title": {
      "ar": "قرب على راحتنا",
      "en": "Closeness Without Pressure"
    },
    "text": {
      "ar": "وش الكلمة اللي تطمنك إننا نقدر نتقرب من بعض على راحتنا الاثنين؟",
      "en": "What could I say to reassure you that we can be close at a pace that suits us both?"
    }
  },
  "afterhours-035": {
    "title": {
      "ar": "مجاملة بعيونك",
      "en": "Look at Me"
    },
    "text": {
      "ar": "إذا ودكم الاثنين، طالعوا بعض وقولوا شي محدد تحبونه في بعض الحين.",
      "en": "If you're both comfortable, look at each other and share one specific thing you love about your partner right now."
    }
  },
  "afterhours-036": {
    "title": {
      "ar": "عالمنا الصغير",
      "en": "Our Little World"
    },
    "text": {
      "ar": "وش التفصيل اللي يخليك تحس إن جلستنا عالم خاص فينا؟",
      "en": "What little detail makes our time together feel like a world of our own?"
    }
  },
  "afterhours-037": {
    "title": {
      "ar": "نرجع للعفوية",
      "en": "Bring Back the Spark"
    },
    "text": {
      "ar": "وش العادة الرومانسية البسيطة اللي ودك ترجع تصير بيننا بعفوية؟",
      "en": "Which little romantic habit would you love to bring back naturally?"
    }
  },
  "afterhours-038": {
    "title": {
      "ar": "نجمة لليلتنا",
      "en": "Tonight's Little Star"
    },
    "text": {
      "ar": "إذا ودكم، كل واحد يرسم نجمة خيالية بإصبعه في الهوا. بعدين اخترعوا لها اسم يخص هالليلة.",
      "en": "If you'd like, each trace an imaginary star in the air, then give it a name that belongs to tonight."
    }
  },
  "afterhours-039": {
    "title": {
      "ar": "لحظة ما نستعجلها",
      "en": "Stay in the Moment"
    },
    "text": {
      "ar": "وش اللحظة اللي تحب نعيشها سوا بدون استعجال؟",
      "en": "Which moment together would you love to slow down and savor?"
    }
  },
  "afterhours-040": {
    "title": {
      "ar": "عادي تغير رأيك",
      "en": "It's Okay to Change Your Mind"
    },
    "text": {
      "ar": "إذا غيرت رأيك في فكرة رومانسية اقترحتها عليك، كيف تحب يكون ردي؟",
      "en": "If you change your mind about a romantic idea I suggest, how would you like me to respond?"
    }
  },
  "afterhours-041": {
    "title": {
      "ar": "ذكرى تقربنا",
      "en": "A Memory That Brings Us Closer"
    },
    "text": {
      "ar": "وش الذكرى اللي تذكرك بلحظة حسيت فيها إني فاهمك وقريب منك؟",
      "en": "Which memory reminds you of a time you felt understood and close to me?"
    }
  },
  "afterhours-042": {
    "title": {
      "ar": "اسم الدلع",
      "en": "What You Call Me"
    },
    "text": {
      "ar": "وش الاسم أو اللقب اللي تحب تناديني فيه إذا كنا لحالنا؟",
      "en": "What name or nickname do you love calling me when it's just the two of us?"
    }
  },
  "afterhours-043": {
    "title": {
      "ar": "اهتمام نجربه",
      "en": "A New Way to Care"
    },
    "text": {
      "ar": "وش الطريقة الجديدة اللي ودك نجرب نعبر فيها عن اهتمامنا ببعض؟",
      "en": "What new way of showing we care would you like us to try?"
    }
  },
  "afterhours-044": {
    "title": {
      "ar": "لك مني",
      "en": "A Gesture for You"
    },
    "text": {
      "ar": "كل واحد يقترح لفتة اهتمام يقدر يسويها الحين. شريكه يختار يقبلها أو يعتذر أو يقترح شي ثاني.",
      "en": "Offer a small caring gesture you could do right now. Your partner can accept, decline, or suggest something else."
    }
  },
  "afterhours-045": {
    "title": {
      "ar": "أقول لك على راحتي",
      "en": "Free to Tell You"
    },
    "text": {
      "ar": "وش يخليك ترتاح وأنت تقول لي عن أمنية رومانسية بدون خوف من ردة فعلي؟",
      "en": "What helps you feel comfortable telling me a romantic wish without worrying about my reaction?"
    }
  },
  "afterhours-046": {
    "title": {
      "ar": "أقدر قربنا",
      "en": "What I Treasure About Us"
    },
    "text": {
      "ar": "وش أكثر شي في قربنا العاطفي ودك تعرف إني أقدره؟",
      "en": "What part of our emotional connection would you love to hear that I treasure?"
    }
  },
  "afterhours-047": {
    "title": {
      "ar": "وش مزاجنا؟",
      "en": "Read the Mood Together"
    },
    "text": {
      "ar": "كيف نسأل بعض إذا ودنا بالغزل الليلة أو نفضل جلسة هادية وبس؟",
      "en": "How can we ask each other whether we're in the mood for romance or just some quiet company tonight?"
    }
  },
  "afterhours-048": {
    "title": {
      "ar": "إذا قلت أحبك",
      "en": "When I Say I Love You"
    },
    "text": {
      "ar": "وش اللفتة اللي تحب تجي مع كلمة أحبك عشان تحس بمعناها أكثر؟",
      "en": "What little gesture makes the words 'I love you' mean even more to you?"
    }
  },
  "afterhours-049": {
    "title": {
      "ar": "نرتبها سوا",
      "en": "Plan a Little Romance"
    },
    "text": {
      "ar": "وش الفكرة الرومانسية اللي ودك نخطط لها ونقسم ترتيبها بيننا؟",
      "en": "What romantic idea would you enjoy planning together, with each of us taking part?"
    }
  },
  "afterhours-050": {
    "title": {
      "ar": "نهاية على راحتنا",
      "en": "End the Night Your Way"
    },
    "text": {
      "ar": "كل واحد يقترح طريقة حلوة نختم فيها السهرة، وبعدين اختاروا اللي يناسبكم الاثنين.",
      "en": "Suggest one lovely way to end the evening, then choose what feels right for both of you."
    }
  },
  "afterhours-052": {
    "title": {
      "ar": "تفصيل من الليلة",
      "en": "Let's Do That Again"
    },
    "text": {
      "ar": "وش الشي الحلو اللي صار الليلة وودك نكرره في سهرة ثانية؟",
      "en": "What little thing about tonight would you love to repeat another evening?"
    }
  },
  "afterhours-053": {
    "title": {
      "ar": "أقول لك إني أبي قربك",
      "en": "I Want to Be Close"
    },
    "text": {
      "ar": "وش العبارة اللي تريحك وتقدر تقولها لي إذا ودك نكون أقرب لبعض؟",
      "en": "What would feel natural to say when you'd like us to be closer?"
    }
  },
  "afterhours-054": {
    "title": {
      "ar": "نبقى شوي",
      "en": "Stay a Little Longer"
    },
    "text": {
      "ar": "كيف تحب أدعوك نكمل جلستنا إذا كنت مرتاح وودك، بدون أي ضغط؟",
      "en": "How would you like me to invite you to stay a little longer, without making you feel pressured?"
    }
  },
  "afterhours-055": {
    "title": {
      "ar": "من الليلة لبكرة",
      "en": "Carry It Into Tomorrow"
    },
    "text": {
      "ar": "وش اللفتة الحلوة اللي ودك نبدأ فيها من الليلة ونستمر عليها بكرة؟",
      "en": "What sweet little gesture would you like to start tonight and carry into tomorrow?"
    }
  },
  "afterhours-056": {
    "title": {
      "ar": "ختامنا الليلة",
      "en": "The Way We End Tonight"
    },
    "text": {
      "ar": "إذا ودكم، كل واحد يقول أمنية رومانسية لختام الليلة. اسمعوا بعض واختاروا سوا اللي يناسبكم، وعادي تختمون بدون أي طلب.",
      "en": "If you'd both like to, share one romantic wish for the end of the evening. Listen to each other and choose what feels right. Ending without a request is fine too."
    }
  },
  "story-r1-t5-v1": {
    "title": {
      "ar": "شي ما تعرفه عني",
      "en": "Something You Don't Know"
    },
    "text": {
      "ar": "وش شي تحبه وتتوقع إني للحين ما اكتشفته عنك؟",
      "en": "What's something you enjoy that I probably haven't discovered about you yet?"
    }
  },
  "story-r1-t5-v2": {
    "title": {
      "ar": "عادة لها سبب",
      "en": "There's a Reason"
    },
    "text": {
      "ar": "وش عادة تسويها وودك أسمع منك قصتها أو أفهم سببها؟",
      "en": "Which habit of yours would you like me to understand better, and why?"
    }
  },
  "story-r1-t5-v3": {
    "title": {
      "ar": "اسألني أكثر",
      "en": "Ask Me More Often"
    },
    "text": {
      "ar": "وش سؤال بسيط يفرحك لو سألتك إياه أكثر؟",
      "en": "What little question would you love me to ask you more often?"
    }
  },
  "story-r1-t6-v1": {
    "title": {
      "ar": "نتعلم سوا",
      "en": "Learn Something Together"
    },
    "text": {
      "ar": "وش مهارة بسيطة ودك نتعلمها سوا هالسنة؟",
      "en": "What new skill would you love us to learn together this year?"
    }
  },
  "story-r1-t6-v2": {
    "title": {
      "ar": "أول صورة هناك",
      "en": "A New Place, a New Photo"
    },
    "text": {
      "ar": "وش مكان ما قد رحنا له سوا وودك نتصور فيه أول ما نزوره؟",
      "en": "Where haven't we been together yet that you'd love us to visit and take a photo?"
    }
  },
  "story-r1-t6-v3": {
    "title": {
      "ar": "أبيك معي",
      "en": "Come Along With Me"
    },
    "text": {
      "ar": "وش تجربة ودك تخوضها وتستانس أكثر لو كنت معك فيها؟",
      "en": "What experience would be even more exciting if I shared it with you?"
    }
  },
  "story-r1-t7-v1": {
    "title": {
      "ar": "أكلة حبيتها بسببي",
      "en": "A Taste I Picked Up From You"
    },
    "text": {
      "ar": "فيه أكلة صرت تحبها من يوم عرفتك؟ وش هي؟",
      "en": "Is there a dish you've grown to love since we got together? Which one?"
    }
  },
  "story-r1-t7-v2": {
    "title": {
      "ar": "وجهتنا المعتادة",
      "en": "Our Go-To Place"
    },
    "text": {
      "ar": "إذا احترنا وين نطلع، وش المكان اللي غالبًا نختاره؟",
      "en": "When we can't decide where to go, where do we usually end up?"
    }
  },
  "story-r1-t7-v3": {
    "title": {
      "ar": "اتفقنا بالنهاية",
      "en": "We Both Loved It"
    },
    "text": {
      "ar": "تتذكر شي اختلفنا على اختياره وبالنهاية عجبنا الاثنين؟",
      "en": "Can you remember something we disagreed about at first but both ended up loving?"
    }
  },
  "story-r1-t8-v1": {
    "title": {
      "ar": "عادة أحبها",
      "en": "A Little Routine I Love"
    },
    "text": {
      "ar": "وش عادة بسيطة صارت بيننا وتستانس كل ما سويناها؟",
      "en": "Which little routine of ours do you always look forward to?"
    }
  },
  "story-r1-t8-v2": {
    "title": {
      "ar": "يوم خاص فينا",
      "en": "Our Weekly Tradition"
    },
    "text": {
      "ar": "لو بنختار يوم من الأسبوع نخلي فيه عادة خاصة لنا، وش اليوم ووش العادة؟",
      "en": "If we picked one day each week for a little tradition of our own, what would it be?"
    }
  },
  "story-r1-t8-v3": {
    "title": {
      "ar": "هنا بيتنا",
      "en": "This Feels Like Home"
    },
    "text": {
      "ar": "وش تفصيل في بيتنا يخليك تحس إنه مكاننا إحنا؟",
      "en": "What little detail makes our home feel like it's truly ours?"
    }
  },
  "story-r1-t9-v1": {
    "title": {
      "ar": "طلعة غير",
      "en": "A Different Weekend"
    },
    "text": {
      "ar": "لو بنغير طلعتنا المعتادة نهاية هالأسبوع، وش تقترح؟",
      "en": "If we switched up our usual weekend plans, what would you suggest?"
    }
  },
  "story-r1-t9-v2": {
    "title": {
      "ar": "نرجع لها؟",
      "en": "Pick It Up Again"
    },
    "text": {
      "ar": "فيه هواية كنا نسويها وتركناها وودك نرجع لها؟",
      "en": "Is there a hobby we used to share that you'd love to pick up again?"
    }
  },
  "story-r1-t9-v3": {
    "title": {
      "ar": "جربها معي",
      "en": "Give It a Try With Me"
    },
    "text": {
      "ar": "وش شي تحبه وودك أجربه معك حتى لو مو من اهتماماتي المعتادة؟",
      "en": "What's something you enjoy that you'd love me to try, even if it isn't usually my thing?"
    }
  },
  "story-r1-t10-v1": {
    "title": {
      "ar": "ذوق جديد",
      "en": "A Change in Taste"
    },
    "text": {
      "ar": "وش شي كنت ما تحبه قبل وصرت تستمتع فيه هالفترة؟",
      "en": "What's something you never used to enjoy but have grown to like lately?"
    }
  },
  "story-r1-t10-v2": {
    "title": {
      "ar": "مكان جديد لنا",
      "en": "Find a New Favorite"
    },
    "text": {
      "ar": "وش مكان تعودنا نروحه وودك نجرب مكان جديد بداله؟",
      "en": "Which place we visit regularly would you like us to swap for somewhere new?"
    }
  },
  "story-r1-t10-v3": {
    "title": {
      "ar": "ما توقعت يعجبك",
      "en": "That Surprised Me"
    },
    "text": {
      "ar": "وش شي اكتشفته عن ذوقي مؤخرًا وما كنت تتوقعه؟",
      "en": "What have you recently discovered about my tastes that surprised you?"
    }
  },
  "story-r1-t11-v1": {
    "title": {
      "ar": "مشوار يروقنا",
      "en": "A Mini Getaway"
    },
    "text": {
      "ar": "وش مشوار بسيط لو طلعناه سوا تحس كأنك أخذت إجازة؟",
      "en": "What little outing together feels like a mini vacation to you?"
    }
  },
  "story-r1-t11-v2": {
    "title": {
      "ar": "فرصة لنا",
      "en": "Find a Moment for Us"
    },
    "text": {
      "ar": "متى نقدر نفضي نفسنا من مشاغل اليوم ونقضي وقت حلو سوا؟",
      "en": "When could we make a little space in our busy day to enjoy each other's company?"
    }
  },
  "story-r1-t11-v3": {
    "title": {
      "ar": "نفصل عن الزحمة",
      "en": "Switch Off Together"
    },
    "text": {
      "ar": "وش نشاط بسيط يساعدك تفصل عن زحمة الأسبوع؟",
      "en": "What simple activity helps you switch off after a busy week?"
    }
  },
  "story-r1-t12-v1": {
    "title": {
      "ar": "ودني مكان",
      "en": "Take Me Somewhere"
    },
    "text": {
      "ar": "لو فضينا من التزاماتنا وصار عندنا وقت لنا، وين ودك نروح؟",
      "en": "If we had some time free from obligations, where would you take us?"
    }
  },
  "story-r1-t12-v2": {
    "title": {
      "ar": "شي يستاهل التخطيط",
      "en": "Worth Planning For"
    },
    "text": {
      "ar": "وش تجربة ودك نسويها سوا حتى لو تحتاج ترتيب من بدري؟",
      "en": "What would you love us to do together, even if it takes a little planning?"
    }
  },
  "story-r1-t12-v3": {
    "title": {
      "ar": "نخليها دايم",
      "en": "Keep This Little Thing"
    },
    "text": {
      "ar": "وش شي في جلساتنا تحب يظل موجود كل مرة نجلس فيها سوا؟",
      "en": "What's one thing you hope we always keep doing when we spend time together?"
    }
  },
  "story-r1-t13-v1": {
    "title": {
      "ar": "نرجع للمكان",
      "en": "Back to an Old Favorite"
    },
    "text": {
      "ar": "وش مكان من بداياتنا ودك نرجع نزوره ونشوف وش تغير فيه؟",
      "en": "Which place from our early days would you love to revisit and see how it's changed?"
    }
  },
  "story-r1-t13-v2": {
    "title": {
      "ar": "طلب من زمان",
      "en": "A Taste of the Old Days"
    },
    "text": {
      "ar": "وش أكلة كنت تطلبها زمان وودك ترجع تجربها معي؟",
      "en": "What did you love ordering years ago that you'd like to try with me again?"
    }
  },
  "story-r1-t13-v3": {
    "title": {
      "ar": "عادة من زمان",
      "en": "That Old Habit"
    },
    "text": {
      "ar": "وش عادة قديمة كانت بيننا وللحين تضحكك إذا تذكرتها؟",
      "en": "Which old habit of ours still makes you laugh when you think about it?"
    }
  },
  "story-r1-t14-v1": {
    "title": {
      "ar": "تجربة ما قد سويناها",
      "en": "Still Trying New Things"
    },
    "text": {
      "ar": "وش تجربة للحين ما قد جربناها سوا وودك نبدأ فيها؟",
      "en": "What haven't we tried together yet that you'd love us to explore?"
    }
  },
  "story-r1-t14-v2": {
    "title": {
      "ar": "اهتمام جديد",
      "en": "Let Me Into Your World"
    },
    "text": {
      "ar": "وش اهتمام جديد صار عندك وودك تشاركني فيه؟",
      "en": "What new interest of yours would you love to share with me?"
    }
  },
  "story-r1-t14-v3": {
    "title": {
      "ar": "ذوقي تغير",
      "en": "I've Changed My Mind"
    },
    "text": {
      "ar": "وش شي في ذوقك تغير وتتوقع إني للحين أحسبك تحبه مثل قبل؟",
      "en": "Which of your tastes has changed without me realizing it?"
    }
  },
  "story-r2-t1-v1": {
    "title": {
      "ar": "ابتسامة للصورة",
      "en": "Smile for the Camera"
    },
    "text": {
      "ar": "سووا كأنكم بتتصورون، وكل واحد يحاول يضحك الثاني بتعابير وجهه.",
      "en": "Pretend you're posing for a photo and try to make each other laugh using only facial expressions."
    }
  },
  "story-r2-t1-v2": {
    "title": {
      "ar": "صورة رسمية وصورة على طبيعتنا",
      "en": "The Posed and the Candid"
    },
    "text": {
      "ar": "مثلوا وقفتكم في صورة رسمية، وبعدين سووا وقفة ثانية كأن محد يشوفكم.",
      "en": "Pose for a formal photo, then strike the pose you'd use if nobody were watching."
    }
  },
  "story-r2-t1-v3": {
    "title": {
      "ar": "وقفتك من اختياري",
      "en": "Strike a Silly Pose"
    },
    "text": {
      "ar": "كل واحد يقترح للثاني وقفة صورة مضحكة، وجربوها إذا ودكم.",
      "en": "Choose a silly photo pose for each other and try it if you're both up for it."
    }
  },
  "story-r2-t2-v1": {
    "title": {
      "ar": "ضيفنا المشهور",
      "en": "Tonight's Special Guest"
    },
    "text": {
      "ar": "كل واحد يقدم شريكه كأنه ضيف مشهور في برنامج، ويذكر عنه شي حلو.",
      "en": "Introduce your partner as a celebrity guest on a show and mention something wonderful about them."
    }
  },
  "story-r2-t2-v2": {
    "title": {
      "ar": "خبر عاجل",
      "en": "Breaking News"
    },
    "text": {
      "ar": "اختاروا موقف طريف من يومكم وقدموه بصوت مذيع أخبار جاد.",
      "en": "Report a funny moment from your day in the voice of a very serious newsreader."
    }
  },
  "story-r2-t2-v3": {
    "title": {
      "ar": "إعلان سهرتنا",
      "en": "Tonight's Trailer"
    },
    "text": {
      "ar": "تخيلوا إن سهرتكم لها إعلان مثل الأفلام. كل واحد يقول جملة تشوق الناس لها.",
      "en": "Imagine tonight has a movie trailer. Take turns delivering a line to get the audience excited."
    }
  },
  "story-r2-t3-v1": {
    "title": {
      "ar": "قهوة بدون كلام",
      "en": "Coffee Without Words"
    },
    "text": {
      "ar": "واحد يمثل إنه يطلب قهوة بدون كلام، والثاني يخمن وش يبي. بعدين بدّلوا الأدوار.",
      "en": "Mime ordering a coffee while your partner guesses what you want, then swap roles."
    }
  },
  "story-r2-t3-v2": {
    "title": {
      "ar": "بكرة إجازة!",
      "en": "Tomorrow's a Day Off!"
    },
    "text": {
      "ar": "كل واحد يمثل ردة فعله لو جاه خبر إن بكرة إجازة، بدون ما يتكلم.",
      "en": "Without speaking, act out how you'd react to finding out tomorrow is a day off."
    }
  },
  "story-r2-t3-v3": {
    "title": {
      "ar": "مستعجل على البطيء",
      "en": "In a Hurry, in Slow Motion"
    },
    "text": {
      "ar": "مثلوا كيف تتجهزون لطلعة مستعجلة، بس بحركات بطيئة ومبالغ فيها.",
      "en": "Act out getting ready in a rush, but do everything in exaggerated slow motion."
    }
  },
  "story-r2-t4-v1": {
    "title": {
      "ar": "أربع جمل بس",
      "en": "A Four-Sentence Adventure"
    },
    "text": {
      "ar": "اخترعوا قصة عن طلعة خيالية. كل واحد يضيف جملة بالتناوب لين تصير أربع جمل.",
      "en": "Invent a story about an imaginary outing, taking turns until you've told it in four sentences."
    }
  },
  "story-r2-t4-v2": {
    "title": {
      "ar": "طبخة بخمس نجوم",
      "en": "A Five-Star Disaster"
    },
    "text": {
      "ar": "تخيلوا إن طبختكم خربت. كل واحد يخترع لها اسم كأنها طبق في مطعم فاخر.",
      "en": "Imagine a cooking disaster. Each give it a name worthy of a fancy restaurant menu."
    }
  },
  "story-r2-t4-v3": {
    "title": {
      "ar": "عذر ما يصدق",
      "en": "The Most Ridiculous Excuse"
    },
    "text": {
      "ar": "تخيلوا إنكم تأخرتوا عن موعد، واخترعوا عذر مضحك من جملتين.",
      "en": "Pretend you're late for an imaginary appointment and invent a funny two-sentence excuse."
    }
  },
  "story-r2-t5-v1": {
    "title": {
      "ar": "أول سلام",
      "en": "The Way We Said Hello"
    },
    "text": {
      "ar": "إذا تذكرون، مثلوا كيف سلمتوا على بعض في أول لقاء، وقولوا وش كان يدور في بالكم.",
      "en": "If you remember, recreate your first greeting and tell each other what was going through your mind."
    }
  },
  "story-r2-t5-v2": {
    "title": {
      "ar": "قبل أول مكالمة",
      "en": "Before That First Call"
    },
    "text": {
      "ar": "تذكرون شي كنتوا ناوين تقولونه قبل أول مكالمة؟ كل واحد يشارك اللي يتذكره.",
      "en": "Do you remember something you planned to say before your first phone call? Share what you recall."
    }
  },
  "story-r2-t5-v3": {
    "title": {
      "ar": "أول خجل",
      "en": "That Shy Little Moment"
    },
    "text": {
      "ar": "إذا فيه موقف استحيتوا فيه من بعض في بداياتكم، مثلوه بخفة إذا كنتوا مرتاحين.",
      "en": "If you remember a shy moment from your early days, recreate it playfully if you're both comfortable."
    }
  },
  "story-r2-t6-v1": {
    "title": {
      "ar": "تحية ما يعرفها إلا إحنا",
      "en": "Our Secret Handshake"
    },
    "text": {
      "ar": "اخترعوا تحية خاصة بينكم من حركتين، تقدرون تستخدمونها متى ما ودكم.",
      "en": "Invent a secret two-gesture greeting that belongs just to the two of you."
    }
  },
  "story-r2-t6-v2": {
    "title": {
      "ar": "اسم طبختنا",
      "en": "Name Our Signature Dish"
    },
    "text": {
      "ar": "اختاروا طبخة ودكم تتقنونها سوا، واخترعوا لها اسم طريف.",
      "en": "Choose a dish you'd love to master together and give it a playful name."
    }
  },
  "story-r2-t6-v3": {
    "title": {
      "ar": "اسم لفريقنا",
      "en": "A Name for Our Team"
    },
    "text": {
      "ar": "كل واحد يقترح اسم لطيف لكم كفريق، وبعدين اختاروا اللي يعجبكم.",
      "en": "Suggest a fun team name for the two of you, then pick your favorite."
    }
  },
  "story-r2-t7-v1": {
    "title": {
      "ar": "وش هالصوت؟",
      "en": "Guess That Household Sound"
    },
    "text": {
      "ar": "كل واحد يقلد صوت شي في البيت، والثاني يحاول يعرف وش هو.",
      "en": "Imitate the sound of something in your home and let your partner guess what it is."
    }
  },
  "story-r2-t7-v2": {
    "title": {
      "ar": "جولة في بيتنا",
      "en": "The Home Tour"
    },
    "text": {
      "ar": "تخيلوا إنكم مرشدين سياحيين، وكل واحد يقدم للثاني جولة في ركن يحبه من البيت.",
      "en": "Pretend you're tour guides and give each other a tour of your favorite spot at home."
    }
  },
  "story-r2-t7-v3": {
    "title": {
      "ar": "اختراع يستاهل التصفيق",
      "en": "The Greatest Invention Ever"
    },
    "text": {
      "ar": "كل واحد يختار غرض عادي من البيت ويسوق له كأنه أعظم اختراع في العالم.",
      "en": "Pick an everyday object and pitch it as if it were the greatest invention in the world."
    }
  },
  "story-r2-t8-v1": {
    "title": {
      "ar": "خمن طلبي",
      "en": "Guess My Order"
    },
    "text": {
      "ar": "كل واحد يمثل طلب شريكه المعتاد من المطعم بدون ما يقول اسم الأكلة، والثاني يخمن.",
      "en": "Act out your partner's usual restaurant order without naming the dish, and let them guess."
    }
  },
  "story-r2-t8-v2": {
    "title": {
      "ar": "جائزة القهوة",
      "en": "And the Coffee Award Goes To…"
    },
    "text": {
      "ar": "قولوا طلب قهوتكم المعتاد بصوت مقدم حفل يعلن اسم الفائز بجائزة.",
      "en": "Announce your usual coffee order as if you were revealing the winner of a prestigious award."
    }
  },
  "story-r2-t8-v3": {
    "title": {
      "ar": "مطعم على ذوقنا",
      "en": "Our Imaginary Restaurant"
    },
    "text": {
      "ar": "تخيلوا إنكم بتفتحون مطعم يجمع أكلاتكم المفضلة. اخترعوا له اسم سوا.",
      "en": "Imagine opening a restaurant serving all your favorite foods. Come up with a name together."
    }
  },
  "story-r2-t9-v1": {
    "title": {
      "ar": "حماسك يضحكني",
      "en": "That Excited Look"
    },
    "text": {
      "ar": "إذا ودكم، كل واحد يقلد حماس شريكه قبل الطلعة بطريقة لطيفة ما تضايقه.",
      "en": "If you're both up for it, affectionately imitate how your partner gets excited before an outing."
    }
  },
  "story-r2-t9-v2": {
    "title": {
      "ar": "أنا أخطط لك",
      "en": "I'll Plan for You"
    },
    "text": {
      "ar": "بدلوا أدوار التخطيط. كل واحد يقترح طلعة يتوقع إنها على ذوق الثاني.",
      "en": "Swap planning roles: each suggest an outing you think your partner would love."
    }
  },
  "story-r2-t9-v3": {
    "title": {
      "ar": "صوت كرتوني",
      "en": "A Cartoon Voice"
    },
    "text": {
      "ar": "اختاروا عبارة دايم تقولونها لبعض، وكل واحد يقولها بصوت شخصية كرتونية من خياله.",
      "en": "Pick a familiar phrase you say to each other and deliver it in your own cartoon voice."
    }
  },
  "story-r2-t10-v1": {
    "title": {
      "ar": "فندق غريب",
      "en": "The Strangest Hotel"
    },
    "text": {
      "ar": "تخيلوا إنكم وصلتم لفندق وغرفتكم شكلها غريب. مثلوا ردة فعلكم واخترعوا وش فيها.",
      "en": "Imagine arriving at a hotel with a bizarre room. Act out your reactions and invent what's inside."
    }
  },
  "story-r2-t10-v2": {
    "title": {
      "ar": "مدينة من خيالنا",
      "en": "A City of Our Own"
    },
    "text": {
      "ar": "كل واحد يخترع اسم مضحك لمدينة خيالية ممكن نسافر لها سوا.",
      "en": "Invent a funny name for an imaginary city you'd travel to together."
    }
  },
  "story-r2-t10-v3": {
    "title": {
      "ar": "شنطة مستحيلة",
      "en": "The Impossible Packing List"
    },
    "text": {
      "ar": "كل واحد يختار غرض عادي من حوله. تخيلوا إن هالغرضين كل اللي أخذتوه معكم في سفرة، وش بتسوون؟",
      "en": "Choose one everyday object each. Imagine those are all you've packed for a trip. How would you manage?"
    }
  },
  "story-r2-t11-v1": {
    "title": {
      "ar": "طلعة على آخر لحظة",
      "en": "The Last-Minute Outing"
    },
    "text": {
      "ar": "مثلوا كيف تتجهزون لطلعة جاية فجأة، وخلو التقليد لطيف ومضحك بدون إحراج.",
      "en": "Act out getting ready for a surprise outing. Keep the imitation playful and kind."
    }
  },
  "story-r2-t11-v2": {
    "title": {
      "ar": "بطل البيت",
      "en": "Everyday Superheroes"
    },
    "text": {
      "ar": "كل واحد يخترع لشريكه لقب بطل خارق يناسب شغلة يسويها كل يوم.",
      "en": "Give your partner a superhero name based on something they do every day."
    }
  },
  "story-r2-t11-v3": {
    "title": {
      "ar": "نشرة مزاجنا",
      "en": "Today's Mood Forecast"
    },
    "text": {
      "ar": "سووا نشرة جوية مضحكة عن مزاجكم اليوم، وكل واحد يضيف توقع حلو للثاني.",
      "en": "Make a playful weather forecast for your moods today, including a kind prediction for each other."
    }
  },
  "story-r2-t12-v1": {
    "title": {
      "ar": "خمن اللحن",
      "en": "Name That Tune"
    },
    "text": {
      "ar": "إذا ودكم، دندنوا لحن تعرفونه بصوت طريف وخلوا الثاني يخمنه.",
      "en": "If you're both up for it, hum a familiar tune in a silly voice and let your partner guess it."
    }
  },
  "story-r2-t12-v2": {
    "title": {
      "ar": "مشية الفائز",
      "en": "The Victory Walk"
    },
    "text": {
      "ar": "كل واحد يمثل كيف بيمشي لو جاه خبر إنه فاز بإجازة مفاجئة.",
      "en": "Act out your victory walk after finding out you've won an unexpected vacation."
    }
  },
  "story-r2-t12-v3": {
    "title": {
      "ar": "جائزة هالأسبوع",
      "en": "This Week's Little Award"
    },
    "text": {
      "ar": "كل واحد يخترع جائزة طريفة لإنجاز بسيط سواه شريكه هالأسبوع.",
      "en": "Invent a playful award for a little achievement your partner made this week."
    }
  },
  "story-r2-t13-v1": {
    "title": {
      "ar": "كيف كنا نتجهز؟",
      "en": "Getting Ready Back Then"
    },
    "text": {
      "ar": "إذا ودكم، مثلوا كيف كنتوا تتجهزون للطلعات في أول زواجكم.",
      "en": "If you're in the mood, act out how you used to get ready for outings early in your marriage."
    }
  },
  "story-r2-t13-v2": {
    "title": {
      "ar": "عبارة لها قصة",
      "en": "The Story Behind Our Saying"
    },
    "text": {
      "ar": "كل واحد يقول عبارة قديمة خاصة بينكم، والثاني يحاول يتذكر قصتها.",
      "en": "Share an old phrase that's special to you both and let your partner recall the story behind it."
    }
  },
  "story-r2-t13-v3": {
    "title": {
      "ar": "كأننا تو تعارفنا",
      "en": "Nice to Meet You Again"
    },
    "text": {
      "ar": "تخيلوا إنكم تو تعارفتوا، وكل واحد يسأل الثاني سؤال خفيف كأنه أول لقاء.",
      "en": "Pretend you've just met and ask each other a playful first-meeting question."
    }
  },
  "story-r2-t14-v1": {
    "title": {
      "ar": "مزحة للحين تضحكنا",
      "en": "Still Funny After All This Time"
    },
    "text": {
      "ar": "كل واحد يذكر مزحة قديمة بينكم ويقول ليه للحين تضحكه.",
      "en": "Share an old inside joke and explain why it still makes you laugh."
    }
  },
  "story-r2-t14-v2": {
    "title": {
      "ar": "نعيد اللقطة",
      "en": "Recreate the Photo"
    },
    "text": {
      "ar": "تذكروا صورة قديمة لكم وحاولوا تعيدون وقفتها من الذاكرة، بدون ما تحتاجون تتصورون.",
      "en": "Remember an old photo of yourselves and try recreating the pose from memory. No camera needed."
    }
  },
  "story-r2-t14-v3": {
    "title": {
      "ar": "مسلسل يومنا",
      "en": "Our Everyday Sitcom"
    },
    "text": {
      "ar": "لو يومكم العادي صار مسلسل كوميدي، وش العنوان اللي بتختارونه له؟",
      "en": "If your everyday life became a sitcom, what title would you give it?"
    }
  },
  "story-r3-t1-v1": {
    "title": {
      "ar": "مشوار بشروطنا",
      "en": "A Walk With a Twist"
    },
    "text": {
      "ar": "تخيلوا إنكم بتتمشون في الحي وتبون تضيفون للمشوار فكرة مرحة. كل واحد يختار بالسر، وبعد الكشف قرروا إذا ودكم تجربونها.",
      "en": "Imagine taking a neighborhood walk with a playful twist. Choose privately, then decide together if you'd like to try it."
    },
    "options": [
      {
        "id": "a",
        "label": {
          "ar": "نلاحظ ثلاث تفاصيل ما انتبهنا لها قبل",
          "en": "Spot three details we've never noticed before"
        }
      },
      {
        "id": "b",
        "label": {
          "ar": "نخترع أسامي للشوارع",
          "en": "Make up names for the streets"
        }
      },
      {
        "id": "c",
        "label": {
          "ar": "واحد يختار الطريق والثاني يخمن وين بنروح",
          "en": "One leads the way while the other guesses where we're going"
        }
      }
    ]
  },
  "story-r3-t1-v2": {
    "title": {
      "ar": "إعلان من خيالنا",
      "en": "Sell Me Anything"
    },
    "text": {
      "ar": "اختاروا غرض عادي من حولكم، وكل واحد يختار بالسر كيف يسوي له إعلان. بعد الكشف جربوا الإعلان إذا ودكم.",
      "en": "Pick an everyday object nearby and secretly choose how you'd advertise it. After revealing your choices, try making the ad if you're in the mood."
    },
    "options": [
      {
        "id": "a",
        "label": {
          "ar": "وثائقي بصوت جاد",
          "en": "A serious documentary"
        }
      },
      {
        "id": "b",
        "label": {
          "ar": "إعلان بحماس مبالغ فيه",
          "en": "An over-the-top commercial"
        }
      },
      {
        "id": "c",
        "label": {
          "ar": "إعلان بصوت غامض",
          "en": "A mysterious voice-over"
        }
      }
    ]
  },
  "story-r3-t1-v3": {
    "title": {
      "ar": "سالفة صارت تضحك",
      "en": "Funny Looking Back"
    },
    "text": {
      "ar": "وش موقف عادي صار بيننا، وكل ما تذكرناه الحين ضحكنا؟",
      "en": "What ordinary moment between us has become funny in hindsight?"
    }
  },
  "story-r3-t2-v1": {
    "title": {
      "ar": "أحس إنك معي",
      "en": "Really Here With Me"
    },
    "text": {
      "ar": "وش أكثر تصرف يخليك تحس إني حاضر معك ومو مشغول عنك؟ اختاروا لحالكم، وبعد الكشف سولفوا عن السبب.",
      "en": "What makes you feel I'm really there with you? Choose separately, then talk about why."
    },
    "options": [
      {
        "id": "a",
        "label": {
          "ar": "شريكي يسمعني بدون استعجال",
          "en": "My partner listens without rushing me"
        }
      },
      {
        "id": "b",
        "label": {
          "ar": "يتذكر تفصيل قلته له",
          "en": "They remember a detail I shared"
        }
      },
      {
        "id": "c",
        "label": {
          "ar": "يشاركني شي من يومه",
          "en": "They share something about their day"
        }
      }
    ]
  },
  "story-r3-t2-v2": {
    "title": {
      "ar": "شعور نحتفظ فيه",
      "en": "A Feeling Worth Keeping"
    },
    "text": {
      "ar": "لو نقدر نحفظ شعور حلو من يوم عادي في ظرف ونرجع له، وش الشعور اللي بتختارونه؟ جاوبوا بالسر.",
      "en": "If you could tuck one good feeling from an ordinary day into an envelope and revisit it, which would you choose? Keep your choices hidden until you both answer."
    },
    "options": [
      {
        "id": "a",
        "label": {
          "ar": "راحة إني مفهوم",
          "en": "The comfort of feeling understood"
        }
      },
      {
        "id": "b",
        "label": {
          "ar": "ضحكة جت من غير ترتيب",
          "en": "An unexpected laugh"
        }
      },
      {
        "id": "c",
        "label": {
          "ar": "الفخر بشي سويناه سوا",
          "en": "Pride in something we did together"
        }
      }
    ]
  },
  "story-r3-t2-v3": {
    "title": {
      "ar": "تفصيل من مشوارنا",
      "en": "A Little Outing to Remember"
    },
    "text": {
      "ar": "وش تفصيل حلو للحين تتذكره من مشوار بسيط طلعناه سوا؟",
      "en": "What little detail from a simple outing together still makes you smile?"
    }
  },
  "story-r3-t3-v1": {
    "title": {
      "ar": "أول علامة على الخريطة",
      "en": "Our First Adventure Pin"
    },
    "text": {
      "ar": "لو بنرسم خريطة لتجارب جديدة نسويها سوا، وش بتكون أول تجربة؟ اختاروا بالسر، وبعد الكشف اتفقوا على خطوة صغيرة تقدرون تبدون فيها.",
      "en": "Imagine a map of new experiences to share. Secretly choose your first stop, then find one small step you could take toward it."
    },
    "options": [
      {
        "id": "a",
        "label": {
          "ar": "نتعلم مهارة جديدة",
          "en": "Learn a new skill"
        }
      },
      {
        "id": "b",
        "label": {
          "ar": "نزور مكان قريب ما قد رحنا له",
          "en": "Visit a nearby place we've never been to"
        }
      },
      {
        "id": "c",
        "label": {
          "ar": "نسوي شي بأيدينا",
          "en": "Make something with our own hands"
        }
      }
    ]
  },
  "story-r3-t3-v2": {
    "title": {
      "ar": "تذكار من المستقبل",
      "en": "A Souvenir From the Future"
    },
    "text": {
      "ar": "تخيلوا إنكم لقيتوا تذكار من مغامرة للحين ما عشتوها. وش ودكم يكون؟ اختاروا لحالكم، وبعدين اخترعوا قصة له.",
      "en": "Imagine finding a souvenir from an adventure you haven't had yet. Pick one privately, then invent the story behind it together."
    },
    "options": [
      {
        "id": "a",
        "label": {
          "ar": "مفتاح قديم",
          "en": "An old key"
        }
      },
      {
        "id": "b",
        "label": {
          "ar": "دفتر فيه رسمة سويناها سوا",
          "en": "A notebook with a sketch we made together"
        }
      },
      {
        "id": "c",
        "label": {
          "ar": "تذكرة بدون اسم الوجهة",
          "en": "A ticket with no destination printed on it"
        }
      }
    ]
  },
  "story-r3-t3-v3": {
    "title": {
      "ar": "فرحة كبرت معنا",
      "en": "A Win We Shared"
    },
    "text": {
      "ar": "وش إنجاز بسيط فرحت فيه أكثر يوم احتفلنا فيه سوا؟",
      "en": "What little achievement felt even better because we celebrated it together?"
    }
  },
  "story-r3-t4-v1": {
    "title": {
      "ar": "هدية للحين معي",
      "en": "A Gift I Kept"
    },
    "text": {
      "ar": "وش هدية بسيطة مني للحين محتفظ فيها؟ وإذا ودك، قل لي ليه تعني لك شي.",
      "en": "What's a small gift from me that you've held on to? If you'd like, tell me why it matters."
    }
  },
  "story-r3-t4-v2": {
    "title": {
      "ar": "هدية على ذوقك",
      "en": "You Really Know Me"
    },
    "text": {
      "ar": "تتذكر هدية مني حسيت وقتها إني منتبه لذوقك؟ وش اللي خلاها مميزة؟",
      "en": "Do you remember a gift that made you feel I really knew your taste? What made it special?"
    }
  },
  "story-r3-t4-v3": {
    "title": {
      "ar": "قيمتها في معناها",
      "en": "More Than a Price Tag"
    },
    "text": {
      "ar": "وش هدية بيننا تتذكر شعورك يوم أخذتها أكثر من قيمتها المادية؟",
      "en": "Which gift between us do you remember for how it made you feel rather than what it cost?"
    }
  },
  "story-r3-t5-v1": {
    "title": {
      "ar": "سالفة ما ملينا منها",
      "en": "We Could Talk for Hours"
    },
    "text": {
      "ar": "وش سالفة من بداياتنا اندمجنا فيها لدرجة ما حسينا بالوقت؟",
      "en": "Which conversation from our early days made us lose track of time?"
    }
  },
  "story-r3-t5-v2": {
    "title": {
      "ar": "للحين أتذكر كلامك",
      "en": "You Remembered That?"
    },
    "text": {
      "ar": "وش تفصيل قلته لي في بداياتنا وتفاجأت إني للحين أتذكره؟",
      "en": "What little thing did you tell me early on that you were surprised I remembered?"
    }
  },
  "story-r3-t5-v3": {
    "title": {
      "ar": "سؤال قربنا",
      "en": "The Question That Broke the Ice"
    },
    "text": {
      "ar": "تتذكر سؤال سألتك إياه في أول تعارفنا وخلاك ترتاح لي؟",
      "en": "Can you remember an early question I asked that helped you feel at ease with me?"
    }
  },
  "story-r3-t6-v1": {
    "title": {
      "ar": "أول مرة ارتحت معك",
      "en": "The First Time I Felt at Home"
    },
    "text": {
      "ar": "متى أول مرة حسيت إنك تقدر تكون على طبيعتك معي؟",
      "en": "When did you first feel you could really be yourself around me?"
    }
  },
  "story-r3-t6-v2": {
    "title": {
      "ar": "خففت عني التوتر",
      "en": "You Put Me at Ease"
    },
    "text": {
      "ar": "وش تصرف بسيط مني خفف توترك أو خجلك في بداياتنا؟",
      "en": "What little thing did I do that helped ease your nerves in our early days?"
    }
  },
  "story-r3-t6-v3": {
    "title": {
      "ar": "تفاصيل البدايات",
      "en": "Our First Months"
    },
    "text": {
      "ar": "وش ذكرى من أول شهورنا ودك نحافظ على تفاصيلها وما ننساها؟",
      "en": "Which memory from our first months would you love us to remember in detail?"
    }
  },
  "story-r3-t7-v1": {
    "title": {
      "ar": "مكان صار له معنى",
      "en": "A Place That Became Ours"
    },
    "text": {
      "ar": "وش مكان كان عادي بالنسبة لك، وصار له معنى خاص من يوم رحناه سوا؟",
      "en": "What place used to be ordinary to you but became special after we went there together?"
    }
  },
  "story-r3-t7-v2": {
    "title": {
      "ar": "أنت تتذكرها أكثر",
      "en": "The Detail You Remember"
    },
    "text": {
      "ar": "وش تفصيل من أول طلعاتنا تتوقع إنك تتذكره أوضح مني؟",
      "en": "What detail from one of our first outings do you think you remember better than I do?"
    }
  },
  "story-r3-t7-v3": {
    "title": {
      "ar": "ورني المكان من جديد",
      "en": "Show Me Around Again"
    },
    "text": {
      "ar": "لو رجعنا لمكان من بداياتنا، وش أول تفصيل بتوريني إياه؟",
      "en": "If we went back to a place from our early days, what would you point out first?"
    }
  },
  "story-r3-t8-v1": {
    "title": {
      "ar": "احتفال من بداياتنا",
      "en": "An Early Celebration"
    },
    "text": {
      "ar": "وش أكثر شي عجبك في أول احتفال رتبناه لبعض؟",
      "en": "What did you enjoy most about one of the first celebrations we planned for each other?"
    }
  },
  "story-r3-t8-v2": {
    "title": {
      "ar": "نعيد المفاجأة؟",
      "en": "Let's Recreate the Surprise"
    },
    "text": {
      "ar": "وش مفاجأة من أول سنتين لنا ودك نكرر فكرتها بطريقتنا الحين؟",
      "en": "Which surprise from our first two years would you love to recreate in our own way now?"
    }
  },
  "story-r3-t8-v3": {
    "title": {
      "ar": "عرفت إنك تعرفني",
      "en": "You Know Me So Well"
    },
    "text": {
      "ar": "وش موقف صار في مناسبة لنا وخلاك تحس إني أعرفك زين؟",
      "en": "What moment at a celebration made you feel I knew you really well?"
    }
  },
  "story-r3-t9-v1": {
    "title": {
      "ar": "يوم ودي أعيده",
      "en": "A Day I'd Relive"
    },
    "text": {
      "ar": "لو تقدر تعيش يوم واحد من سفراتنا مرة ثانية، وش اليوم اللي بتختاره؟",
      "en": "If you could relive one day from our travels, which would you choose?"
    }
  },
  "story-r3-t9-v2": {
    "title": {
      "ar": "طعم يذكرني فينا",
      "en": "A Flavor That Takes Me Back"
    },
    "text": {
      "ar": "وش أكلة جربناها في سفرة وللحين تذكرك فينا؟",
      "en": "Which meal from a trip still reminds you of us?"
    }
  },
  "story-r3-t9-v3": {
    "title": {
      "ar": "اكتشفت فيك شي",
      "en": "Travel Taught Me This About You"
    },
    "text": {
      "ar": "وش شي جديد اكتشفته عني وإحنا مسافرين سوا؟",
      "en": "What did you discover about me while traveling together?"
    }
  },
  "story-r3-t10-v1": {
    "title": {
      "ar": "قدرنا عليها سوا",
      "en": "We Did It Together"
    },
    "text": {
      "ar": "وش موقف تعاونّا فيه وللحين تفخر بالطريقة اللي تعاملنا معه فيها؟",
      "en": "What did we tackle together that still makes you proud of how we handled it?"
    }
  },
  "story-r3-t10-v2": {
    "title": {
      "ar": "كنت في صفي",
      "en": "I Knew You Had My Back"
    },
    "text": {
      "ar": "متى حسيت إني واقف معك من جد؟",
      "en": "When did you truly feel I had your back?"
    }
  },
  "story-r3-t10-v3": {
    "title": {
      "ar": "قرار نعتز فيه",
      "en": "A Choice I'm Glad We Made"
    },
    "text": {
      "ar": "وش قرار أخذناه سوا وللحين تحس إنه كان من أحسن قراراتنا؟",
      "en": "Which decision we made together are you especially glad we made?"
    }
  },
  "story-r3-t11-v1": {
    "title": {
      "ar": "ليلة وسط الزحمة",
      "en": "An Evening Amid the Chaos"
    },
    "text": {
      "ar": "وش ليلة وسط فترة انشغال تتذكر إننا قدرنا نستانس فيها سوا؟",
      "en": "Which evening together stands out from a particularly busy time in our lives?"
    }
  },
  "story-r3-t11-v2": {
    "title": {
      "ar": "غيّرنا خططنا لبعض",
      "en": "Making Time for Each Other"
    },
    "text": {
      "ar": "تتذكر مرة غيرنا فيها خططنا عشان بعض وحسيت إنها كانت تستاهل؟",
      "en": "Can you remember a time we changed our plans for each other and felt it was worth it?"
    }
  },
  "story-r3-t11-v3": {
    "title": {
      "ar": "لحظة تسوى إجازة",
      "en": "A Little Moment, a Big Memory"
    },
    "text": {
      "ar": "وش لحظة قصيرة عشناها سوا وحسيت بعدها براحة كأنك أخذت إجازة؟",
      "en": "What brief moment together left you feeling as refreshed as if you'd taken a holiday?"
    }
  },
  "story-r3-t12-v1": {
    "title": {
      "ar": "انتبهت لك قبل تقول",
      "en": "You Noticed Before I Asked"
    },
    "text": {
      "ar": "تتذكر مرة انتبهت فيها لشي تحتاجه قبل ما تطلبه؟ وش كان؟",
      "en": "Can you remember a time I noticed something you needed before you asked?"
    }
  },
  "story-r3-t12-v2": {
    "title": {
      "ar": "حركة ما نسيتها",
      "en": "A Gesture That Stayed With Me"
    },
    "text": {
      "ar": "وش تصرف عفوي مني للحين تتذكره بابتسامة؟",
      "en": "Which spontaneous little gesture of mine still makes you smile?"
    }
  },
  "story-r3-t12-v3": {
    "title": {
      "ar": "المناسبة من وجهة نظرك",
      "en": "Your Side of the Story"
    },
    "text": {
      "ar": "اختار ذكرى من مناسبة قديمة لنا، واحك لي تفصيل تتوقع إني ما أعرفه عنها.",
      "en": "Pick a memory from an old celebration of ours and tell me a detail I might not know."
    }
  },
  "story-r3-t13-v1": {
    "title": {
      "ar": "سالفة ما نمل منها",
      "en": "A Story I Love Retelling"
    },
    "text": {
      "ar": "وش سالفة قديمة عن علاقتنا للحين تحب تحكيها؟",
      "en": "What's an old story about our relationship you still love to tell?"
    }
  },
  "story-r3-t13-v2": {
    "title": {
      "ar": "تذكرتها الحين",
      "en": "A Memory That Just Came Back"
    },
    "text": {
      "ar": "وش ذكرى بيننا غابت عن بالك ورجعت لك وأنت معي الحين؟",
      "en": "What's a memory of us that had slipped your mind but has just come back?"
    }
  },
  "story-r3-t13-v3": {
    "title": {
      "ar": "يا ليت عندنا صورة",
      "en": "The Photo We Never Took"
    },
    "text": {
      "ar": "وش لحظة من سنيننا الأولى تتمنى لو كانت عندنا صورة منها؟",
      "en": "Which moment from our early years do you wish we'd captured in a photo?"
    }
  },
  "story-r3-t14-v1": {
    "title": {
      "ar": "عادة ما تغيرت",
      "en": "A Tradition That's Stayed With Us"
    },
    "text": {
      "ar": "وش عادة حلوة بيننا استمرت رغم تغير ظروف حياتنا؟",
      "en": "Which lovely habit of ours has stayed with us as life has changed?"
    }
  },
  "story-r3-t14-v2": {
    "title": {
      "ar": "شي للحين مثل أول",
      "en": "Still Like the Early Days"
    },
    "text": {
      "ar": "وش شي فينا للحين يشبه أيام بداياتنا؟",
      "en": "What about us still feels just like the early days?"
    }
  },
  "story-r3-t14-v3": {
    "title": {
      "ar": "ذكرى كبر معناها",
      "en": "A Memory That Means More Now"
    },
    "text": {
      "ar": "وش ذكرى قديمة صرت تقدرها أكثر مع مرور السنين؟",
      "en": "Which old memory have you come to appreciate more over the years?"
    }
  },
  "story-r4-t1-v1": {
    "title": {
      "ar": "وش طلبك إذا ضاق خلقك؟",
      "en": "Your Comfort Food"
    },
    "text": {
      "ar": "كل واحد يخمن وش الأكلة اللي يطلبها شريكه إذا كان وده يعدل مزاجه. بعدين تأكدوا من بعض.",
      "en": "Guess what your partner likes to order when they need a little pick-me-up, then check with each other."
    }
  },
  "story-r4-t1-v2": {
    "title": {
      "ar": "طبخة تفرحك",
      "en": "A Homemade Favorite"
    },
    "text": {
      "ar": "كل واحد يخمن وش الطبخة اللي بتفرح شريكه لو جهزها له بالبيت، وبعدها اسمعوا الإجابة.",
      "en": "Guess which home-cooked meal would make your partner happiest, then hear their answer."
    }
  },
  "story-r4-t1-v3": {
    "title": {
      "ar": "حلا ما ترفضه",
      "en": "The Dessert You Can't Resist"
    },
    "text": {
      "ar": "كل واحد يخمن وش الحلا اللي شريكه نادر يرفضه، وبعدين قارنوا توقعاتكم.",
      "en": "Guess which dessert your partner rarely turns down, then compare your guesses."
    }
  },
  "story-r4-t2-v1": {
    "title": {
      "ar": "ارفع الصوت!",
      "en": "Turn It Up!"
    },
    "text": {
      "ar": "كل واحد يخمن وش الأغنية اللي شريكه دايم يرفع الصوت إذا اشتغلت. تأكدوا من الإجابات.",
      "en": "Guess which song always makes your partner turn up the volume, then see if you're right."
    }
  },
  "story-r4-t2-v2": {
    "title": {
      "ar": "دندنها لي",
      "en": "Hum It for Me"
    },
    "text": {
      "ar": "إذا ودكم، كل واحد يدندن لحن يتوقع إن شريكه يحبه، والثاني يحاول يعرفه.",
      "en": "If you're both in the mood, hum a tune you think your partner loves and see if they recognize it."
    }
  },
  "story-r4-t2-v3": {
    "title": {
      "ar": "أغنية لها قصة",
      "en": "The Story Behind Your Song"
    },
    "text": {
      "ar": "كل واحد يخمن أغنية من المفضلات عند شريكه، وبعدها خلوه يقول ليه يحبها.",
      "en": "Guess one of your partner's favorite songs, then let them tell you why they love it."
    }
  },
  "story-r4-t3-v1": {
    "title": {
      "ar": "وين تروح عشان تروق؟",
      "en": "Your Place to Unwind"
    },
    "text": {
      "ar": "كل واحد يخمن وين يحب شريكه يروح إذا احتاج يروق، وبعدها اسمعوا الإجابة.",
      "en": "Guess where your partner likes to go to unwind, then hear their answer."
    }
  },
  "story-r4-t3-v2": {
    "title": {
      "ar": "ركنك المفضل",
      "en": "Your Favorite Corner"
    },
    "text": {
      "ar": "خمّنوا أي ركن في البيت يحب شريككم يجلس فيه أكثر، وخلوه يقول ليه.",
      "en": "Guess your partner's favorite spot at home and let them explain why."
    }
  },
  "story-r4-t3-v3": {
    "title": {
      "ar": "مكان على مزاجك",
      "en": "Somewhere You'd Love"
    },
    "text": {
      "ar": "كل واحد يقترح مكان هادي يتوقع إن شريكه بينبسط فيه، والثاني يقول إذا وافق ذوقه.",
      "en": "Suggest a peaceful place you think your partner would enjoy and see whether it's their kind of spot."
    }
  },
  "story-r4-t4-v1": {
    "title": {
      "ar": "وش يضحكك أكثر؟",
      "en": "What Makes You Laugh?"
    },
    "text": {
      "ar": "خمّنوا نوع السوالف اللي تضحك شريككم أكثر شي، وبعدين جربوا تقولون مثال.",
      "en": "Guess what kind of story makes your partner laugh the most, then try telling one."
    }
  },
  "story-r4-t4-v2": {
    "title": {
      "ar": "ضحكة من كلمة",
      "en": "Make You Smile"
    },
    "text": {
      "ar": "كل واحد يقول عبارة يتوقع إنها بتضحك شريكه، بشرط تكون لطيفة وما تجرح.",
      "en": "Try a line you think will make your partner laugh, keeping it light and kind."
    }
  },
  "story-r4-t4-v3": {
    "title": {
      "ar": "كوميديان على ذوقك",
      "en": "Your Favorite Funny Person"
    },
    "text": {
      "ar": "كل واحد يخمن شخصية كوميدية أو ممثل كوميدي يحبه شريكه، وبعدها تأكدوا.",
      "en": "Guess a comedian or funny character your partner enjoys, then check your guesses."
    }
  },
  "story-r4-t5-v1": {
    "title": {
      "ar": "أول شي لفت نظرك",
      "en": "What You First Noticed"
    },
    "text": {
      "ar": "كل واحد يخمن وش أول شي لفت نظر شريكه فيه، وبعدين يسمع الجواب الحقيقي.",
      "en": "Guess what your partner first noticed about you, then hear their real answer."
    }
  },
  "story-r4-t5-v2": {
    "title": {
      "ar": "كلمة من أول لقاء",
      "en": "Words You Remember"
    },
    "text": {
      "ar": "كل واحد يخمن وش الجملة اللي قالها في أول لقاء وللحين عالقة في بال شريكه.",
      "en": "Guess which thing you said at your first meeting still sticks in your partner's mind."
    }
  },
  "story-r4-t5-v3": {
    "title": {
      "ar": "صوتك أول مرة",
      "en": "That First Phone Call"
    },
    "text": {
      "ar": "كل واحد يخمن وش أكثر شي عجب شريكه في أول مكالمة بينهم، وبعدها تأكدوا.",
      "en": "Guess what your partner liked most about your first phone call together, then check."
    }
  },
  "story-r4-t6-v1": {
    "title": {
      "ar": "سؤال استحيت تسأله",
      "en": "The Question You Never Asked"
    },
    "text": {
      "ar": "كل واحد يخمن سؤال كان شريكه وده يسأله في بداياتهم واستحى. عادي ما يشارك إذا ما وده.",
      "en": "Guess a question your partner may have been shy to ask early on. They're free not to share it."
    }
  },
  "story-r4-t6-v2": {
    "title": {
      "ar": "هواية فاجأتك",
      "en": "That Interest Surprised You"
    },
    "text": {
      "ar": "كل واحد يخمن أي هواية من هواياته فاجأت شريكه في البدايات، وبعدها يسمع الإجابة.",
      "en": "Guess which of your own interests surprised your partner in the early days, then hear their answer."
    }
  },
  "story-r4-t6-v3": {
    "title": {
      "ar": "كنت أبيك تعرفني",
      "en": "What I Wanted You to Know"
    },
    "text": {
      "ar": "كل واحد يخمن شي كان شريكه يتمنى إنه يعرفه عنه من البداية، وبعدين اسمعوا بعض.",
      "en": "Guess what your partner hoped you'd understand about them early on, then hear each other out."
    }
  },
  "story-r4-t7-v1": {
    "title": {
      "ar": "قهوتك بالضبط",
      "en": "Your Exact Coffee Order"
    },
    "text": {
      "ar": "كل واحد يخمن طلب قهوة شريكه بكل تفاصيله، وبعدين قارنوا الطلب الحقيقي.",
      "en": "Guess your partner's exact coffee order, then compare it with the real one."
    }
  },
  "story-r4-t7-v2": {
    "title": {
      "ar": "مطعم وقت الحيرة",
      "en": "The Go-To Restaurant"
    },
    "text": {
      "ar": "إذا احتار شريكك وين يأكل، وش أول مطعم تتوقع يقترحه؟ كل واحد يخمن ثم يسأل الثاني.",
      "en": "When your partner can't decide where to eat, which restaurant do you think they'd suggest first? Guess, then ask."
    }
  },
  "story-r4-t7-v3": {
    "title": {
      "ar": "إضافة ما تستغني عنها",
      "en": "That Favorite Extra"
    },
    "text": {
      "ar": "كل واحد يخمن وش الإضافة اللي شريكه دايم يطلبها مع أكلته المفضلة، ثم تأكدوا.",
      "en": "Guess which extra your partner usually adds to their favorite meal, then compare."
    }
  },
  "story-r4-t8-v1": {
    "title": {
      "ar": "ذكراك من أول سنة",
      "en": "Your First-Year Favorite"
    },
    "text": {
      "ar": "كل واحد يخمن وش الذكرى اللي بيختارها شريكه من أول سنة زواج، وبعدها اسمعوا قصتها.",
      "en": "Guess your partner's favorite memory from your first year of marriage, then hear the story."
    }
  },
  "story-r4-t8-v2": {
    "title": {
      "ar": "صورة تحبها",
      "en": "Your Favorite Early Photo"
    },
    "text": {
      "ar": "خمّنوا أي صورة من أول سنة زواج يحبها شريككم أكثر، وبعدين اسألوه.",
      "en": "Guess which photo from your first year of marriage your partner loves most, then ask."
    }
  },
  "story-r4-t8-v3": {
    "title": {
      "ar": "احتفال ودك نعيده",
      "en": "Let's Celebrate Like That Again"
    },
    "text": {
      "ar": "كل واحد يخمن أي احتفال من بداياتهم يتمنى شريكه يعيد فكرته.",
      "en": "Guess which celebration from your early days your partner would love to recreate."
    }
  },
  "story-r4-t9-v1": {
    "title": {
      "ar": "طلعة على بالك",
      "en": "An Outing Worth Repeating"
    },
    "text": {
      "ar": "كل واحد يخمن وش طلعة قديمة يتمنى شريكه يكررها هالشهر، وبعدها قارنوا.",
      "en": "Guess which past outing your partner would love to repeat this month, then compare."
    }
  },
  "story-r4-t9-v2": {
    "title": {
      "ar": "نرجع للسفرة",
      "en": "Back to That Trip"
    },
    "text": {
      "ar": "كل واحد يخمن أي مكان بيختاره شريكه لو قدروا يرجعون لسفرة من سفراتهم القديمة.",
      "en": "Guess which spot your partner would revisit if you could return to a past trip together."
    }
  },
  "story-r4-t9-v3": {
    "title": {
      "ar": "أحلى نشاط سويناه",
      "en": "Your Favorite Shared Activity"
    },
    "text": {
      "ar": "خمّنوا وش أكثر نشاط استمتع فيه شريككم من الأشياء اللي سويتوها سوا، وبعدين اسمعوا اختياره.",
      "en": "Guess which shared activity your partner enjoyed most, then hear their choice."
    }
  },
  "story-r4-t10-v1": {
    "title": {
      "ar": "هدية بدون مناسبة",
      "en": "Just-Because Gift"
    },
    "text": {
      "ar": "كل واحد يخمن وش هدية بسيطة بتفرح شريكه لو جابها له بدون مناسبة.",
      "en": "Guess a little gift your partner would enjoy for no special occasion."
    }
  },
  "story-r4-t10-v2": {
    "title": {
      "ar": "مفاجأة ما تكلف",
      "en": "A Surprise That Costs Nothing"
    },
    "text": {
      "ar": "كل واحد يقترح مفاجأة ما تحتاج شراء شي، ويتوقع ردة فعل شريكه. بعدين اسمعوا رأيه.",
      "en": "Suggest a surprise that costs nothing, guess your partner's reaction, and then hear what they think."
    }
  },
  "story-r4-t10-v3": {
    "title": {
      "ar": "مفاجأة أو اختيارك؟",
      "en": "Surprise or Your Own Pick?"
    },
    "text": {
      "ar": "كل واحد يخمن إذا شريكه يحب الهدية تكون مفاجأة أو يفضل يختارها بنفسه، وبعدين اسمعوا السبب.",
      "en": "Guess whether your partner prefers a surprise gift or choosing it themselves, then hear why."
    }
  },
  "story-r4-t11-v1": {
    "title": {
      "ar": "وقتك المفضل معي",
      "en": "Your Favorite Time With Me"
    },
    "text": {
      "ar": "كل واحد يخمن وش الوقت من اليوم اللي شريكه يحب يقضيه معه أكثر، وبعدين تأكدوا.",
      "en": "Guess your partner's favorite time of day to spend with you, then check."
    }
  },
  "story-r4-t11-v2": {
    "title": {
      "ar": "ساعة لنا",
      "en": "An Hour to Ourselves"
    },
    "text": {
      "ar": "لو فضينا ساعة من التزاماتنا، وش تتوقع شريكك يفضل نسوي فيها؟ خمّنوا ثم قارنوا.",
      "en": "If we had an hour free from our commitments, what do you think your partner would enjoy doing? Guess, then compare."
    }
  },
  "story-r4-t11-v3": {
    "title": {
      "ar": "وش تشتاق له إذا انشغلنا؟",
      "en": "The Routine You Miss"
    },
    "text": {
      "ar": "كل واحد يخمن وش العادة البسيطة بينكم اللي يشتاق لها شريكه إذا كثرت مشاغلكم.",
      "en": "Guess which little shared routine your partner misses when life gets busy."
    }
  },
  "story-r4-t12-v1": {
    "title": {
      "ar": "بعد أسبوع متعب",
      "en": "After a Long Week"
    },
    "text": {
      "ar": "كل واحد يخمن وش أول شي يريح شريكه بعد أسبوع متعب، وبعدين يتأكد منه.",
      "en": "Guess what helps your partner unwind after a demanding week, then ask them."
    }
  },
  "story-r4-t12-v2": {
    "title": {
      "ar": "نطلع أو نقعد؟",
      "en": "Go Out or Stay In?"
    },
    "text": {
      "ar": "كل واحد يخمن إذا شريكه وده بطلعة الليلة أو بجلسة هادية في البيت.",
      "en": "Guess whether your partner would prefer going out tonight or staying in for a quiet evening."
    }
  },
  "story-r4-t12-v3": {
    "title": {
      "ar": "مساعدة تفرق",
      "en": "A Little Help That Matters"
    },
    "text": {
      "ar": "كل واحد يخمن وش مساعدة بسيطة ممكن تفرق مع شريكه هالفترة، وبعدها اسألوه إذا فعلا يحتاجها.",
      "en": "Guess one small way you could help your partner right now, then ask if they'd actually appreciate it."
    }
  },
  "story-r4-t13-v1": {
    "title": {
      "ar": "كمل مزحتنا",
      "en": "Finish Our Inside Joke"
    },
    "text": {
      "ar": "كل واحد يبدأ بكلمة من مزحة قديمة بينكم، والثاني يحاول يكملها.",
      "en": "Start an old inside joke with its first word and let your partner try to finish it."
    }
  },
  "story-r4-t13-v2": {
    "title": {
      "ar": "موقف للحين يضحكك",
      "en": "Still Makes You Laugh"
    },
    "text": {
      "ar": "خمّنوا وش موقف قديم بينكم للحين يضحك شريككم، وبعدين احكوا السالفة.",
      "en": "Guess which old moment still makes your partner laugh, then tell the story."
    }
  },
  "story-r4-t13-v3": {
    "title": {
      "ar": "لقب من زمان",
      "en": "An Old Nickname"
    },
    "text": {
      "ar": "كل واحد يخمن وش لقب قديم بينكم للحين يحبه شريكه، وبعدها اسألوه.",
      "en": "Guess which old nickname your partner still likes, then ask."
    }
  },
  "story-r4-t14-v1": {
    "title": {
      "ar": "سالفة بداياتنا",
      "en": "The Story We'd Tell"
    },
    "text": {
      "ar": "إذا أحد سأل شريكك عن بداياتكم، وش السالفة اللي تتوقع بيختار يحكيها؟",
      "en": "If someone asked your partner about your early days, which story do you think they'd tell?"
    }
  },
  "story-r4-t14-v2": {
    "title": {
      "ar": "حلم تغير",
      "en": "A Dream That Changed"
    },
    "text": {
      "ar": "كل واحد يخمن وش حلم قديم تغير عند شريكه مع مرور السنين، وبعدها اسمعوا وش تغير فيه.",
      "en": "Guess which old dream of your partner's has changed over the years, then listen to how it's evolved."
    }
  },
  "story-r4-t14-v3": {
    "title": {
      "ar": "اهتمام ما لاحظته",
      "en": "A New Interest I Might Have Missed"
    },
    "text": {
      "ar": "كل واحد يخمن وش شي جديد صار يعجب شريكه ويمكن ما انتبه له للحين، ثم اسألوه.",
      "en": "Guess a new interest your partner may have picked up without you noticing, then ask them."
    }
  },
  "story-r5-t1-v1": {
    "title": {
      "ar": "ضحكتني من قلب",
      "en": "You Made My Day"
    },
    "text": {
      "ar": "تذكروا موقف ضحككم فيه شريككم وعدّل مزاجكم. احكوا له وش اللي ضحككم.",
      "en": "Recall a time your partner made you laugh and lifted your mood. Tell them what made it so funny."
    }
  },
  "story-r5-t1-v2": {
    "title": {
      "ar": "شكر على ضحكة",
      "en": "Thanks for the Laugh"
    },
    "text": {
      "ar": "كل واحد يقول لشريكه وش يحب في حسه الفكاهي، إذا فيه شي معين على باله.",
      "en": "Tell your partner something you enjoy about their sense of humor."
    }
  },
  "story-r5-t1-v3": {
    "title": {
      "ar": "تلطف الجو",
      "en": "Lightening the Mood"
    },
    "text": {
      "ar": "وش موقف خفف فيه شريكك ثقل الجو بتصرف لطيف؟ قول له كيف فرق معك.",
      "en": "Tell your partner about a time they lightened a tense moment and how it helped you."
    }
  },
  "story-r5-t2-v1": {
    "title": {
      "ar": "طيبة شفتها فيك",
      "en": "Kindness in Action"
    },
    "text": {
      "ar": "كل واحد يذكر موقف شاف فيه طيبة شريكه ويقول وش اللي أثر فيه.",
      "en": "Recall a moment when you saw your partner's kindness in action and tell them what touched you."
    }
  },
  "story-r5-t2-v2": {
    "title": {
      "ar": "حنان بدون كلام",
      "en": "Tenderness Without Words"
    },
    "text": {
      "ar": "تذكروا موقف حسيتوا فيه بحنان بعض بدون ما تحتاجون تقولون شي.",
      "en": "Recall a moment when you felt each other's tenderness without a word being spoken."
    }
  },
  "story-r5-t2-v3": {
    "title": {
      "ar": "طيبتك في بيتنا",
      "en": "What Your Kindness Brings Home"
    },
    "text": {
      "ar": "كل واحد يقول لشريكه وش يضيف لطفه لأجواء البيت.",
      "en": "Tell your partner how their kindness makes your home a better place."
    }
  },
  "story-r5-t3-v1": {
    "title": {
      "ar": "ابتسامة أحبها",
      "en": "That Smile"
    },
    "text": {
      "ar": "إذا ودكم، طالعوا بعض وقولوا شي تحبونه في ابتسامة شريككم.",
      "en": "If you're both comfortable, look at each other and share something you love about your partner's smile."
    }
  },
  "story-r5-t3-v2": {
    "title": {
      "ar": "فهمتها بعدين",
      "en": "I Understand It Now"
    },
    "text": {
      "ar": "تذكروا تصرف بسيط فهمتوا معناه الطيب بعد فترة، وقولوا لشريككم كيف تغير فهمكم له.",
      "en": "Recall a little gesture whose kind intention you understood only later. Share what changed your perspective."
    }
  },
  "story-r5-t3-v3": {
    "title": {
      "ar": "تفصيل يذكرني فيك",
      "en": "A Little Reminder of You"
    },
    "text": {
      "ar": "كل واحد يذكر شي عادي في يومه يذكره بشريكه، غير الصور والرسايل.",
      "en": "Name an everyday thing that reminds you of your partner, other than photos or messages."
    }
  },
  "story-r5-t4-v1": {
    "title": {
      "ar": "أحب حماسك",
      "en": "I Love Your Enthusiasm"
    },
    "text": {
      "ar": "كل واحد يقول لشريكه وش يعجبه في طريقته إذا سولف عن شي يحبه.",
      "en": "Tell your partner what you enjoy about the way they talk about something they love."
    }
  },
  "story-r5-t4-v2": {
    "title": {
      "ar": "حماسك يعديني",
      "en": "Your Excitement Is Contagious"
    },
    "text": {
      "ar": "تذكروا موقف تحمس فيه شريككم لشي وخلاكم تتحمسون معه.",
      "en": "Recall a time your partner's excitement made you excited too."
    }
  },
  "story-r5-t4-v3": {
    "title": {
      "ar": "اهتمامك يهمني",
      "en": "What Matters to You"
    },
    "text": {
      "ar": "كل واحد يشجع شريكه بكلمة صادقة عن اهتمام أو هواية يحبها.",
      "en": "Offer your partner a sincere word of encouragement about an interest or hobby they enjoy."
    }
  },
  "story-r5-t5-v1": {
    "title": {
      "ar": "سؤال فرق معي",
      "en": "A Question That Mattered"
    },
    "text": {
      "ar": "إذا تذكرون سؤال من شريككم حسسكم بالاهتمام، اشكروه وقولوا ليه.",
      "en": "If you remember a question that made you feel cared for, thank your partner and explain why."
    }
  },
  "story-r5-t5-v2": {
    "title": {
      "ar": "انتبهت لي من البداية",
      "en": "You Noticed Early On"
    },
    "text": {
      "ar": "كل واحد يذكر تفصيل انتبه له شريكه في بداياتهم وفرحه.",
      "en": "Share a little thing your partner noticed about you early on that made you happy."
    }
  },
  "story-r5-t5-v3": {
    "title": {
      "ar": "أحب كيف تسمعني",
      "en": "The Way You Listen"
    },
    "text": {
      "ar": "وش أكثر شي تحبه في طريقة شريكك وهو يسمع سوالفك؟ قول له.",
      "en": "Tell your partner what you most appreciate about the way they listen to you."
    }
  },
  "story-r5-t6-v1": {
    "title": {
      "ar": "عفويتك حلوة",
      "en": "Naturally You"
    },
    "text": {
      "ar": "كل واحد يقول لشريكه عن صفة عفوية يحبها فيه، بدون ما يحتاج يغيرها أو يتكلف.",
      "en": "Tell your partner about a natural quality you love just as it is."
    }
  },
  "story-r5-t6-v2": {
    "title": {
      "ar": "على طبيعتك قربتني",
      "en": "Being Yourself Brings Us Closer"
    },
    "text": {
      "ar": "تذكروا موقف حسيتوا فيه بالقرب من بعض لأن شريككم كان على طبيعته.",
      "en": "Recall a moment when your partner being themselves made you feel closer."
    }
  },
  "story-r5-t6-v3": {
    "title": {
      "ar": "خلك مثل ما أنت",
      "en": "Keep Being You"
    },
    "text": {
      "ar": "كل واحد يذكر عادة عفوية يحبها في شريكه ويتمنى تستمر، إذا كانت تريحه بعد.",
      "en": "Share a natural little habit you love in your partner and hope they keep, if they enjoy it too."
    }
  },
  "story-r5-t7-v1": {
    "title": {
      "ar": "عرفت طلبي",
      "en": "You Remembered My Order"
    },
    "text": {
      "ar": "اشكروا بعض على موقف تذكر فيه شريككم طلبكم المفضل من غير ما تسألونه.",
      "en": "Thank your partner for a time they remembered your favorite order without being asked."
    }
  },
  "story-r5-t7-v2": {
    "title": {
      "ar": "بالضبط على ذوقي",
      "en": "Just My Taste"
    },
    "text": {
      "ar": "كل واحد يذكر اختيار سواه شريكه وكان مناسب لذوقه، ويقول وش أعجبه فيه.",
      "en": "Recall a choice your partner made that suited your taste and tell them what you liked about it."
    }
  },
  "story-r5-t7-v3": {
    "title": {
      "ar": "الصغائر اللي تفرق",
      "en": "The Little Things Add Up"
    },
    "text": {
      "ar": "وش تفصيل بسيط ينتبه له شريكك ويخليك تحس بالاهتمام؟ شاركه معه.",
      "en": "Tell your partner about a little detail they notice that makes you feel cared for."
    }
  },
  "story-r5-t8-v1": {
    "title": {
      "ar": "مفاجأة ما نسيتها",
      "en": "A Surprise I Remember"
    },
    "text": {
      "ar": "كل واحد يختار مفاجأة بسيطة من شريكه للحين يتذكرها ويشكره عليها.",
      "en": "Choose a little surprise from your partner that you still remember and thank them for it."
    }
  },
  "story-r5-t8-v2": {
    "title": {
      "ar": "وش خلاها مميزة؟",
      "en": "What Made It Special?"
    },
    "text": {
      "ar": "تذكروا مفاجأة حلوة بينكم وقولوا وش اللي خلاها مميزة غير الهدية نفسها.",
      "en": "Recall a lovely surprise and share what made it special beyond the gift itself."
    }
  },
  "story-r5-t8-v3": {
    "title": {
      "ar": "أقدر الفكرة",
      "en": "It's the Thought"
    },
    "text": {
      "ar": "كل واحد يذكر فكرة حلوة حاول شريكه يسويها له، ويقدر محاولته حتى لو ما ضبطت مثل ما خطط.",
      "en": "Recall a thoughtful idea your partner tried for you and appreciate the effort, even if it didn't go to plan."
    }
  },
  "story-r5-t9-v1": {
    "title": {
      "ar": "لاحظت مزاجي",
      "en": "You Picked Up on My Mood"
    },
    "text": {
      "ar": "تذكروا موقف لاحظ فيه شريككم إن مزاجكم تغير وسأل عنكم. وش اللي فرق معكم؟",
      "en": "Recall a time your partner noticed a change in your mood and checked in. What mattered about it?"
    }
  },
  "story-r5-t9-v2": {
    "title": {
      "ar": "تذكرت اللي يهمني",
      "en": "You Remembered What Matters"
    },
    "text": {
      "ar": "اشكروا بعض على موعد أو تفصيل تذكره شريككم وكان مهم لكم.",
      "en": "Thank your partner for remembering a date or detail that was important to you."
    }
  },
  "story-r5-t9-v3": {
    "title": {
      "ar": "اهتمام ما أمل منه",
      "en": "Care That Never Gets Old"
    },
    "text": {
      "ar": "وش تصرف بسيط يكرره شريكك وللحين تقدره كل مرة؟",
      "en": "What little act of care does your partner repeat that you still appreciate every time?"
    }
  },
  "story-r5-t10-v1": {
    "title": {
      "ar": "جربتها عشاني",
      "en": "You Gave It a Chance"
    },
    "text": {
      "ar": "كل واحد يشكر شريكه على تجربة وافق يجربها معه، حتى لو ما كانت من اهتماماته.",
      "en": "Thank your partner for giving something a chance with you, even if it wasn't their usual interest."
    }
  },
  "story-r5-t10-v2": {
    "title": {
      "ar": "طلعنا من الروتين",
      "en": "A Welcome Change"
    },
    "text": {
      "ar": "تذكروا مرة اقترح فيها شريككم تغيير بسيط للروتين وطلعت التجربة حلوة.",
      "en": "Recall a time your partner suggested a change to your routine that turned out to be enjoyable."
    }
  },
  "story-r5-t10-v3": {
    "title": {
      "ar": "أعجبني إنك حاولت",
      "en": "I Admire That You Tried"
    },
    "text": {
      "ar": "كل واحد يذكر شي جديد حاول شريكه يتعلمه ويشجعه على جهده، مهما كانت النتيجة.",
      "en": "Recognize something new your partner tried to learn and encourage their effort, whatever the outcome."
    }
  },
  "story-r5-t11-v1": {
    "title": {
      "ar": "لقيت وقت لي",
      "en": "You Made Time for Me"
    },
    "text": {
      "ar": "اشكروا بعض على وقت خصصه شريككم لكم رغم انشغاله.",
      "en": "Thank your partner for making time for you even when life was busy."
    }
  },
  "story-r5-t11-v2": {
    "title": {
      "ar": "غيرت خطتك عشاني",
      "en": "Making Room for Me"
    },
    "text": {
      "ar": "تذكروا مرة عدل فيها شريككم خطته عشانكم، وقولوا كيف حسيتوا وقتها.",
      "en": "Recall a time your partner adjusted their plans for you and share how it made you feel."
    }
  },
  "story-r5-t11-v3": {
    "title": {
      "ar": "جلسة بسيطة وأثر كبير",
      "en": "A Small Moment That Mattered"
    },
    "text": {
      "ar": "وش جلسة قصيرة بينكم كان أثرها أكبر مما توقعتوا؟ قولوا لبعض ليه.",
      "en": "Which little moment together meant more than you expected? Tell each other why."
    }
  },
  "story-r5-t12-v1": {
    "title": {
      "ar": "هونت علي يومي",
      "en": "You Made My Day Easier"
    },
    "text": {
      "ar": "كل واحد يذكر لفتة حنونة من شريكه خففت عليه يوم متعب.",
      "en": "Recall a tender gesture from your partner that made a difficult day easier."
    }
  },
  "story-r5-t12-v2": {
    "title": {
      "ar": "رعاية كل يوم",
      "en": "Everyday Care"
    },
    "text": {
      "ar": "اشكروا بعض على شي بسيط من الاهتمام صار جزء من يومكم ويمكن نادر تتكلمون عنه.",
      "en": "Thank each other for a little act of care that's become part of your daily life and often goes unmentioned."
    }
  },
  "story-r5-t12-v3": {
    "title": {
      "ar": "طريقتك تطمني",
      "en": "How You Reassure Me"
    },
    "text": {
      "ar": "وش شي في طريقة شريكك وهو يطمنك يخليك ترتاح؟ قول له.",
      "en": "Tell your partner what you find comforting about the way they reassure you."
    }
  },
  "story-r5-t13-v1": {
    "title": {
      "ar": "حافظ تفاصيلنا",
      "en": "Keeping Our Memories Alive"
    },
    "text": {
      "ar": "كل واحد يشكر شريكه على ذكرى مشتركة للحين يحافظ على تفاصيلها.",
      "en": "Thank your partner for keeping the details of a shared memory alive."
    }
  },
  "story-r5-t13-v2": {
    "title": {
      "ar": "غرض له قصة",
      "en": "An Object With a Story"
    },
    "text": {
      "ar": "تذكروا غرض احتفظ فيه شريككم وصار له معنى خاص لكم. احكوا قصته.",
      "en": "Recall something your partner kept that became meaningful to you. Tell its story."
    }
  },
  "story-r5-t13-v3": {
    "title": {
      "ar": "عادة تستاهل تستمر",
      "en": "A Tradition Worth Keeping"
    },
    "text": {
      "ar": "كل واحد يذكر عادة قديمة يقدر حرص شريكه على استمرارها.",
      "en": "Share an old tradition you appreciate your partner keeping alive."
    }
  },
  "story-r5-t14-v1": {
    "title": {
      "ar": "أحبها أكثر مع السنين",
      "en": "More to Love With Time"
    },
    "text": {
      "ar": "كل واحد يقول لشريكه عن صفة فيه صار يقدرها أكثر مع مرور السنين.",
      "en": "Tell your partner which quality you've grown to appreciate more over the years."
    }
  },
  "story-r5-t14-v2": {
    "title": {
      "ar": "للحين تبهرني",
      "en": "You Still Amaze Me"
    },
    "text": {
      "ar": "إذا ودكم، طالعوا بعض واذكروا شي للحين يعجبكم في شريككم.",
      "en": "If you're comfortable, look at each other and name something you still admire about your partner."
    }
  },
  "story-r5-t14-v3": {
    "title": {
      "ar": "ذكرتني باختياري لك",
      "en": "Why I Chose You"
    },
    "text": {
      "ar": "تذكروا موقف قريب خلاكم تقدرون علاقتكم من جديد، وشاركوه مع بعض.",
      "en": "Recall a recent moment that renewed your appreciation for your relationship and share it."
    }
  },
  "story-r6-t1-v1": {
    "title": {
      "ar": "شي عرفته عن نفسي",
      "en": "Something I Learned About Myself"
    },
    "text": {
      "ar": "يا زوج، احك لزوجتك عن شي اكتشفته عن نفسك مؤخرًا. خليها تسمعك، وإذا ودك تقدر تسألك عنه.",
      "en": "Husband, tell your wife something you've recently discovered about yourself. Let her listen first, and invite her to ask about it if you'd like."
    }
  },
  "story-r6-t1-v2": {
    "title": {
      "ar": "قرار فخورة فيه",
      "en": "A Decision I'm Proud Of"
    },
    "text": {
      "ar": "يا زوجة، احكي لزوجك عن قرار بسيط افتخرتي فيه. خليه يقول لك وش لفت نظره في قصتك.",
      "en": "Wife, tell your husband about a small decision you felt proud of. Let him share what stood out to him."
    }
  },
  "story-r6-t1-v3": {
    "title": {
      "ar": "آخر يوم متعب",
      "en": "At the End of a Long Day"
    },
    "text": {
      "ar": "وش المساعدة البسيطة اللي تحب أعرضها عليك إذا رجعت من يوم متعب؟",
      "en": "What little help would you welcome from me at the end of a tiring day?"
    }
  },
  "story-r6-t2-v1": {
    "title": {
      "ar": "أرتاح أكون نفسي معك",
      "en": "I Can Be Myself With You"
    },
    "text": {
      "ar": "يا زوج، قل لزوجتك وش الصفة اللي تخليك ترتاح وتكون على طبيعتك معها. اذكر موقف يوضحها.",
      "en": "Husband, tell your wife which quality makes you feel comfortable being yourself around her. Share a moment that illustrates it."
    }
  },
  "story-r6-t2-v2": {
    "title": {
      "ar": "سمعت رأيي",
      "en": "You Made Room for My Voice"
    },
    "text": {
      "ar": "يا زوجة، تذكري موقف أعطاك فيه زوجك فرصة تعبرين عن رأيك. قولي له وش التصرف اللي ودك يستمر بينكم.",
      "en": "Wife, recall a time your husband made room for your opinion. Tell him what you'd like to keep doing in your conversations."
    }
  },
  "story-r6-t2-v3": {
    "title": {
      "ar": "بكرة أهون",
      "en": "An Easier Tomorrow"
    },
    "text": {
      "ar": "وش شغلة نقدر نجهزها سوا الليلة عشان تخف علينا مشاغل بكرة؟",
      "en": "What could we get ready together tonight to make tomorrow easier?"
    }
  },
  "story-r6-t3-v1": {
    "title": {
      "ar": "اكتشفت ذوقك",
      "en": "Getting to Know Your Tastes"
    },
    "text": {
      "ar": "يا زوج، وش شي اكتشفت مع الوقت إن زوجتك تحبه؟ احك لها كيف عرفت، واسمع منها إذا فيه تفاصيل جديدة.",
      "en": "Husband, what have you gradually discovered your wife enjoys? Tell her how you learned it and let her add anything you'd missed."
    }
  },
  "story-r6-t3-v2": {
    "title": {
      "ar": "اهتمام من عالمي",
      "en": "A Little Part of My World"
    },
    "text": {
      "ar": "يا زوجة، شاركي زوجك اهتمام تحبينه وقولي وش شدك له. مو لازم يكون من اهتماماته بعد.",
      "en": "Wife, tell your husband about an interest of yours and what drew you to it. He doesn't have to share that interest."
    }
  },
  "story-r6-t3-v3": {
    "title": {
      "ar": "كيف نحتفل؟",
      "en": "Celebrate Your Way"
    },
    "text": {
      "ar": "إذا جاك خبر يفرحك، وش الطريقة اللي ودك نحتفل فيها سوا؟",
      "en": "When you get good news, how would you love us to celebrate it together?"
    }
  },
  "story-r6-t4-v1": {
    "title": {
      "ar": "آخر سالفة",
      "en": "One Last Conversation"
    },
    "text": {
      "ar": "وش الموضوع اللي تحب نسولف عنه قبل ننام؟",
      "en": "What would you enjoy talking about before we go to sleep?"
    }
  },
  "story-r6-t4-v2": {
    "title": {
      "ar": "عادة قبل النوم",
      "en": "A Little Bedtime Ritual"
    },
    "text": {
      "ar": "وش عادة بسيطة قبل النوم تحس إنها تقربك مني؟",
      "en": "What little bedtime routine helps you feel close to me?"
    }
  },
  "story-r6-t4-v3": {
    "title": {
      "ar": "يومنا أو بكرة؟",
      "en": "Today or Tomorrow?"
    },
    "text": {
      "ar": "قبل النوم، تفضل نسولف عن أحلى شي صار اليوم أو نرتب شي حلو لبكرة؟",
      "en": "Before bed, would you rather talk about today's best moment or make a lovely plan for tomorrow?"
    }
  },
  "story-r6-t5-v1": {
    "title": {
      "ar": "أشجعك أو أشاركك؟",
      "en": "Cheer You On or Join In?"
    },
    "text": {
      "ar": "إذا بتجرب شي جديد، كيف تحب أساندك: أشجعك من بعيد أو أجربه معك؟",
      "en": "When you're trying something new, would you prefer me to cheer you on or join you?"
    }
  },
  "story-r6-t5-v2": {
    "title": {
      "ar": "نتعلم بدون ضغط",
      "en": "Learning Without Pressure"
    },
    "text": {
      "ar": "وش يساعدك ترتاح وإحنا نتعلم شي جديد سوا، حتى لو غلطنا في البداية؟",
      "en": "What helps you feel at ease when we're learning something together, even if we make mistakes?"
    }
  },
  "story-r6-t5-v3": {
    "title": {
      "ar": "إذا ارتبكت",
      "en": "When You Feel Nervous"
    },
    "text": {
      "ar": "لو ارتبكت وأنت تجرب شي قدامي، كيف تحب يكون تصرفي؟",
      "en": "If you get nervous trying something in front of me, how would you like me to respond?"
    }
  },
  "story-r6-t6-v1": {
    "title": {
      "ar": "خطوة لحلمك",
      "en": "One Step Toward Your Dream"
    },
    "text": {
      "ar": "وش خطوة صغيرة نحو حلمك تحب أساعدك فيها؟",
      "en": "What's one small step toward your dream that you'd welcome my help with?"
    }
  },
  "story-r6-t6-v2": {
    "title": {
      "ar": "وش ودك تسمع مني؟",
      "en": "What You Need to Hear"
    },
    "text": {
      "ar": "إذا شاركتني حلم من أحلامك، وش الكلام اللي تتمنى تسمعه مني؟",
      "en": "When you tell me about a dream of yours, what would you love to hear from me?"
    }
  },
  "story-r6-t6-v3": {
    "title": {
      "ar": "طموحاتنا لها وقت",
      "en": "Room for Our Ambitions"
    },
    "text": {
      "ar": "متى نقدر نجلس ونسولف عن طموحاتنا بهدوء ومن غير استعجال؟",
      "en": "When could we make time to talk about our ambitions without feeling rushed?"
    }
  },
  "story-r6-t7-v1": {
    "title": {
      "ar": "متى أساعدك؟",
      "en": "Help or Space?"
    },
    "text": {
      "ar": "إذا كنت تتعلم شي جديد، كيف أعرف متى تحتاج مساعدتي ومتى تفضل تجرب بطريقتك؟",
      "en": "When you're learning something new, how can I tell when you'd welcome help and when you'd rather try on your own?"
    }
  },
  "story-r6-t7-v2": {
    "title": {
      "ar": "إنجاز يهمك",
      "en": "An Achievement Worth Noticing"
    },
    "text": {
      "ar": "وش إنجاز لك هالفترة ودك أسمع قصته وأحتفل فيه معك؟",
      "en": "What's a recent achievement you'd like me to hear about and celebrate with you?"
    }
  },
  "story-r6-t7-v3": {
    "title": {
      "ar": "أمدحك وين؟",
      "en": "Celebrate in Public or Private?"
    },
    "text": {
      "ar": "إذا حققت إنجاز، تحب أمدحك قدام الناس أو يكون المدح بيننا؟ وليه؟",
      "en": "When you accomplish something, would you prefer my praise in front of others or in private? Why?"
    }
  },
  "story-r6-t8-v1": {
    "title": {
      "ar": "إجازة على راحتنا",
      "en": "A Holiday That Suits Us"
    },
    "text": {
      "ar": "إذا بنخطط لإجازة، وش أول شي ودك نتفق عليه عشان نستانس الاثنين؟",
      "en": "When planning a holiday, what should we agree on first so we can both enjoy it?"
    }
  },
  "story-r6-t8-v2": {
    "title": {
      "ar": "نقسم التخطيط",
      "en": "Share the Planning"
    },
    "text": {
      "ar": "كيف تحب نقسم ترتيب طلعتنا عشان يكون التخطيط مريح لنا الاثنين؟",
      "en": "How would you like us to share the planning so neither of us feels overwhelmed?"
    }
  },
  "story-r6-t8-v3": {
    "title": {
      "ar": "جدولك غير جدولي",
      "en": "Different Daily Rhythms"
    },
    "text": {
      "ar": "إذا اختلفت أوقات شغلنا أو راحتنا، وش تحب أراعيه في جدولك؟",
      "en": "When our work or rest schedules differ, what would you like me to keep in mind about yours?"
    }
  },
  "story-r6-t9-v1": {
    "title": {
      "ar": "نرجع لسوالفنا",
      "en": "Reconnecting After Busy Days"
    },
    "text": {
      "ar": "إذا مرت علينا أيام زحمة، وش أحلى طريقة تحب نرجع فيها لسوالفنا؟",
      "en": "After a busy stretch, how would you love us to reconnect?"
    }
  },
  "story-r6-t9-v2": {
    "title": {
      "ar": "تذكرتك وسط الزحمة",
      "en": "Thinking of You on Busy Days"
    },
    "text": {
      "ar": "وش اللفتة البسيطة اللي تحسسك إني متذكرك حتى وأنا مشغول؟",
      "en": "What little gesture would remind you that I'm thinking of you even when I'm busy?"
    }
  },
  "story-r6-t9-v3": {
    "title": {
      "ar": "جلسة مو اجتماع",
      "en": "An Evening, Not a Meeting"
    },
    "text": {
      "ar": "كيف نخلي جلستنا للوناسة والسوالف بدل ما تكون كلها ترتيب مسؤوليات ومواعيد؟",
      "en": "How can we make our time together about enjoying each other instead of discussing chores and schedules?"
    }
  },
  "story-r6-t10-v1": {
    "title": {
      "ar": "تغيير يفرق في يومنا",
      "en": "One Small Change"
    },
    "text": {
      "ar": "وش تغيير بسيط في روتين يومنا تتوقع يخلينا أروق؟",
      "en": "What small change in our daily routine could help us feel more relaxed?"
    }
  },
  "story-r6-t10-v2": {
    "title": {
      "ar": "شي يجدد طاقتك",
      "en": "Something That Recharges You"
    },
    "text": {
      "ar": "وش نشاط نسويه سوا تحس إنه يعطيك طاقة بدل ما يتعبك؟",
      "en": "What activity together leaves you feeling recharged rather than drained?"
    }
  },
  "story-r6-t10-v3": {
    "title": {
      "ar": "نجربها هالأسبوع",
      "en": "Try It This Week"
    },
    "text": {
      "ar": "وش عادة بسيطة ودك نجربها هالأسبوع، ونقرر بعدين إذا تناسبنا؟",
      "en": "What little habit would you like us to try this week and decide afterward whether it suits us?"
    }
  },
  "story-r6-t11-v1": {
    "title": {
      "ar": "أخفف عنك",
      "en": "Lighten Your Load"
    },
    "text": {
      "ar": "وش مسؤولية أقدر أساعدك فيها عشان نفضى لبعض أكثر؟",
      "en": "What responsibility could I help with to free up more time for us?"
    }
  },
  "story-r6-t11-v2": {
    "title": {
      "ar": "مساحة لكل واحد",
      "en": "Space Without Distance"
    },
    "text": {
      "ar": "كيف نقدر نطلب وقت لحالنا ونوضح لبعض إن هالشي ما يقلل من اهتمامنا؟",
      "en": "How can we ask for time alone while reassuring each other that we still care?"
    }
  },
  "story-r6-t11-v3": {
    "title": {
      "ar": "وقت نخصصه لنا",
      "en": "Make Time for Us"
    },
    "text": {
      "ar": "وش الوقت اللي يناسبنا هالأسبوع نخصصه لبعض بدون ما نضغط على أنفسنا؟",
      "en": "When could we realistically set aside time for each other this week without adding pressure?"
    }
  },
  "story-r6-t12-v1": {
    "title": {
      "ar": "مساء على مزاجك",
      "en": "An Evening to Unwind"
    },
    "text": {
      "ar": "لو صار عندنا مساء فاضي، وش يساعدك ترتاح فيه من جد؟",
      "en": "If we had a free evening, what would help you really unwind?"
    }
  },
  "story-r6-t12-v2": {
    "title": {
      "ar": "هواية تحتاج وقت",
      "en": "Make Room for What You Love"
    },
    "text": {
      "ar": "وش شي تحبه وما صرت تلقى له وقت، وكيف أقدر أساعدك ترجع له؟",
      "en": "What's something you enjoy but haven't found time for lately, and how could I help you make room for it?"
    }
  },
  "story-r6-t12-v3": {
    "title": {
      "ar": "تطلبني بدون تردد",
      "en": "It's Okay to Ask"
    },
    "text": {
      "ar": "وش يساعدك ترتاح وأنت تقول لي إنك تحتاج دعم أو اهتمام مني؟",
      "en": "What would make it easier for you to ask me for support or care?"
    }
  },
  "story-r6-t13-v1": {
    "title": {
      "ar": "دعم يناسبك الحين",
      "en": "Support That Changes With Us"
    },
    "text": {
      "ar": "وش طريقة دعم كانت تناسبك قبل وتفضل الحين تكون بشكل مختلف؟",
      "en": "What kind of support suited you before but feels different to you now?"
    }
  },
  "story-r6-t13-v2": {
    "title": {
      "ar": "راحتك بهالمرحلة",
      "en": "What Comfort Means Now"
    },
    "text": {
      "ar": "وش شي ودك أفهمه أكثر عن احتياجاتك وراحتك في هالمرحلة من حياتنا؟",
      "en": "What would you like me to understand better about your needs at this stage of our lives?"
    }
  },
  "story-r6-t13-v3": {
    "title": {
      "ar": "أراعي يومك",
      "en": "Respecting Your Rhythm"
    },
    "text": {
      "ar": "وش شي بسيط أقدر أسويه عشان أراعي أوقات راحتك وانشغالك أكثر؟",
      "en": "What little thing could I do to be more considerate of your busy times and moments of rest?"
    }
  },
  "story-r6-t14-v1": {
    "title": {
      "ar": "علامة أفهمها",
      "en": "A Sign I Can Recognize"
    },
    "text": {
      "ar": "وش علامة في تصرفاتك تساعدني أعرف إنك تحتاج مني اهتمام؟",
      "en": "What sign in your behavior helps me recognize when you'd appreciate some extra care?"
    }
  },
  "story-r6-t14-v2": {
    "title": {
      "ar": "طريقة تطمنك",
      "en": "Familiar Comfort"
    },
    "text": {
      "ar": "وش طريقة اعتدنا عليها في المواساة وللحين تريحك إذا ضاق خلقك؟",
      "en": "What familiar way of comforting you still helps when you're having a difficult day?"
    }
  },
  "story-r6-t14-v3": {
    "title": {
      "ar": "للحين أتعرف عليك",
      "en": "Still Getting to Know You"
    },
    "text": {
      "ar": "رغم السنين اللي قضيناها سوا، وش شي جديد ودك أتعلمه عنك؟",
      "en": "After all the years we've shared, what's something new you'd love me to learn about you?"
    }
  },
  "story-r7-t1-v1": {
    "title": {
      "ar": "كلمة أول ما أشوفك",
      "en": "The First Words I Hear"
    },
    "text": {
      "ar": "وش الكلمة اللي تفرحك لو قلتها لك أول ما أشوفك؟",
      "en": "What would you love to hear me say when I first see you?"
    }
  },
  "story-r7-t1-v2": {
    "title": {
      "ar": "استقبال على ذوقك",
      "en": "Your Kind of Welcome"
    },
    "text": {
      "ar": "إذا التقينا بعد يوم طويل، وش يفرحك أكثر: أستقبلك بحماس أو أقرب منك بهدوء؟",
      "en": "When we reunite after a long day, would you prefer an excited welcome or some quiet closeness?"
    }
  },
  "story-r7-t1-v3": {
    "title": {
      "ar": "تحية خاصة بيننا",
      "en": "Our Own Hello"
    },
    "text": {
      "ar": "وش تحية بسيطة ودك تصير عادة خاصة فينا كل ما التقينا؟",
      "en": "What little greeting would you love us to make our own whenever we see each other?"
    }
  },
  "story-r7-t2-v1": {
    "title": {
      "ar": "تكشخت عشاني",
      "en": "Dressed Up for Our Date"
    },
    "text": {
      "ar": "إذا تكشخت لموعدنا، وش المجاملة اللي تفرحك تسمعها مني؟",
      "en": "When you dress up for our date, what compliment would make you happiest?"
    }
  },
  "story-r7-t2-v2": {
    "title": {
      "ar": "تفصيل يعجبك",
      "en": "A Detail You Like"
    },
    "text": {
      "ar": "وش تفصيل في لبسي أو ستايلي يعجبك ويمكن للحين ما قلت لي عنه؟",
      "en": "What detail about my style do you like but haven't mentioned yet?"
    }
  },
  "story-r7-t2-v3": {
    "title": {
      "ar": "أحس إنك شايفني",
      "en": "Feeling Seen"
    },
    "text": {
      "ar": "وش تصرف مني يخليك تحس إني منتبه لك من جد وإحنا جالسين سوا؟",
      "en": "What little gesture from me makes you feel truly noticed when we're together?"
    }
  },
  "story-r7-t3-v1": {
    "title": {
      "ar": "موعد كأنه الأول",
      "en": "Coffee Like Our First Date"
    },
    "text": {
      "ar": "تخيل إني جالس قدامك في مقهى وكأننا في أول موعد لنا. وش أول شي بتقوله لي؟",
      "en": "Imagine we're sitting across from each other in a café as if it were our first date. What would you say to me?"
    }
  },
  "story-r7-t3-v2": {
    "title": {
      "ar": "غزل يضحكك",
      "en": "Flirting With a Smile"
    },
    "text": {
      "ar": "وش كلمة غزل مني ممكن تضحكك وتفرحك بنفس الوقت؟",
      "en": "What playful compliment from me could make you laugh and feel loved at the same time?"
    }
  },
  "story-r7-t3-v3": {
    "title": {
      "ar": "قهوتي معك غير",
      "en": "Coffee Is Better With You"
    },
    "text": {
      "ar": "وش أكثر شي تحبه في جلسات القهوة اللي تجمعنا؟",
      "en": "What do you enjoy most about the coffee breaks we share?"
    }
  },
  "story-r7-t4-v1": {
    "title": {
      "ar": "أودعك بطريقتك",
      "en": "Your Favorite Goodbye"
    },
    "text": {
      "ar": "إذا بطلع من البيت، وش الطريقة اللي تحب أودعك فيها؟",
      "en": "When I'm heading out, how do you like me to say goodbye?"
    }
  },
  "story-r7-t4-v2": {
    "title": {
      "ar": "رسالة بعد الوداع",
      "en": "A Message After Goodbye"
    },
    "text": {
      "ar": "وش رسالة بسيطة تفرحك لو وصلتك مني بعد ما افترقنا؟",
      "en": "What little message from me would make you smile after we've said goodbye?"
    }
  },
  "story-r7-t4-v3": {
    "title": {
      "ar": "ودي نبقى شوي",
      "en": "A Little Longer Together"
    },
    "text": {
      "ar": "فيه وقت ودعتني فيه وكنت تتمنى لو جلسنا سوا شوي زيادة؟ احك لي عنه إذا ودك.",
      "en": "Can you remember a goodbye when you wished we'd had a little more time together?"
    }
  },
  "story-r7-t5-v1": {
    "title": {
      "ar": "يوم تلتقي عيوننا",
      "en": "When Our Eyes Meet"
    },
    "text": {
      "ar": "إذا تلاقت عيوننا وابتسمنا لبعض، وش يخطر ببالك عادة؟",
      "en": "When our eyes meet and we smile at each other, what usually goes through your mind?"
    }
  },
  "story-r7-t5-v2": {
    "title": {
      "ar": "غزل بدون إحراج",
      "en": "Flirting That Feels Easy"
    },
    "text": {
      "ar": "كيف تحب أغازلك بطريقة تفرحك وما تحرجك؟",
      "en": "How would you like me to flirt with you in a way that feels fun and comfortable?"
    }
  },
  "story-r7-t5-v3": {
    "title": {
      "ar": "مجاملة ما قلتها",
      "en": "A Compliment I've Kept to Myself"
    },
    "text": {
      "ar": "إذا فيه مجاملة للحين تستحي تقولها لي، وش هي؟ عادي تحتفظ فيها لنفسك إذا ما ودك.",
      "en": "Is there a compliment you've felt shy about giving me? You can keep it to yourself if you'd rather."
    }
  },
  "story-r7-t6-v1": {
    "title": {
      "ar": "ألمح لك أو أفاجئك؟",
      "en": "A Hint or a Surprise?"
    },
    "text": {
      "ar": "إذا رتبت لنا موعد، تحب ألمح لك عن تفاصيله أو أخليه مفاجأة؟ وليه؟",
      "en": "If I planned a date for us, would you prefer a little hint or a complete surprise? Why?"
    }
  },
  "story-r7-t6-v2": {
    "title": {
      "ar": "دعوة تفرحك",
      "en": "The Invitation You'd Love"
    },
    "text": {
      "ar": "وش الطريقة الرومانسية اللي تتمنى أعزمك فيها على موعد سوا؟",
      "en": "How would you love me to invite you on a romantic date?"
    }
  },
  "story-r7-t6-v3": {
    "title": {
      "ar": "كرت موعدنا",
      "en": "An Invitation in My Own Words"
    },
    "text": {
      "ar": "لو كتبت لك كرت أعزمك فيه على موعد، وش أول جملة ودك تقراها؟",
      "en": "If I wrote you a date invitation, what would you love its opening line to say?"
    }
  },
  "story-r7-t7-v1": {
    "title": {
      "ar": "غزل من أيام أول",
      "en": "Bring Back the Early-Day Flirting"
    },
    "text": {
      "ar": "وش أسلوب كنت أغازلك فيه أول علاقتنا وودك أرجع له؟",
      "en": "What way of flirting from our early days would you love me to bring back?"
    }
  },
  "story-r7-t7-v2": {
    "title": {
      "ar": "مكان يرجع الحماس",
      "en": "Back to That Excitement"
    },
    "text": {
      "ar": "وش مكان يذكرك بالحماس اللي كنت تحسه وإحنا نتعرف على بعض؟",
      "en": "What place reminds you of how exciting it was when we were getting to know each other?"
    }
  },
  "story-r7-t7-v3": {
    "title": {
      "ar": "كلمة من البدايات",
      "en": "Words Worth Bringing Back"
    },
    "text": {
      "ar": "وش كلمة أو عبارة كنت أقولها لك في بداياتنا وللحين تحب تسمعها؟",
      "en": "What did I used to say in our early days that you'd still love to hear?"
    }
  },
  "story-r7-t8-v1": {
    "title": {
      "ar": "أغنية تشبهنا",
      "en": "A Song That Sounds Like Us"
    },
    "text": {
      "ar": "وش أغنية تحس إنها تشبه جزء من حكايتنا؟ قل لي وش يربطها فينا.",
      "en": "Which song feels like part of our story, and what connects it to us?"
    }
  },
  "story-r7-t8-v2": {
    "title": {
      "ar": "أرسلها بدل الكلام",
      "en": "Say It With a Song"
    },
    "text": {
      "ar": "لو بتغازلني بأغنية بدل الكلام، وش الأغنية اللي بترسلها لي؟",
      "en": "If you wanted to flirt with me through a song, which one would you send?"
    }
  },
  "story-r7-t8-v3": {
    "title": {
      "ar": "أغنية ترجع ذكرى",
      "en": "A Song That Takes Us Back"
    },
    "text": {
      "ar": "وش ذكرى بيننا ترجع لك بتفاصيلها إذا سمعت أغنية معينة؟",
      "en": "What shared memory comes back to you when you hear a particular song?"
    }
  },
  "story-r7-t9-v1": {
    "title": {
      "ar": "عفويتك تعجبني",
      "en": "Your Little Charms"
    },
    "text": {
      "ar": "وش حركة عفوية مني للحين تعجبك كل ما سويتها؟",
      "en": "What little thing I do naturally do you still find charming?"
    }
  },
  "story-r7-t9-v2": {
    "title": {
      "ar": "شعور أول الإعجاب",
      "en": "That Early Spark"
    },
    "text": {
      "ar": "وش تصرف مني يذكرك بشعور الإعجاب اللي كان في بداياتنا؟",
      "en": "What do I do that reminds you of that spark from our early days?"
    }
  },
  "story-r7-t9-v3": {
    "title": {
      "ar": "وسط يوم عادي",
      "en": "A Little Flirting on an Ordinary Day"
    },
    "text": {
      "ar": "كيف تحب أعبر عن إعجابي فيك وسط مشاغل يوم عادي؟",
      "en": "How would you love me to show that I'm attracted to you in the middle of an ordinary day?"
    }
  },
  "story-r7-t10-v1": {
    "title": {
      "ar": "سالفة على المشي",
      "en": "A Walking Conversation"
    },
    "text": {
      "ar": "إذا طلعنا نتمشى لحالنا، وش الموضوع اللي ودك نفتح سالفته؟",
      "en": "When we go for a walk together, what would you love to talk about?"
    }
  },
  "story-r7-t10-v2": {
    "title": {
      "ar": "تمشية بطعم موعد",
      "en": "A Walk That Feels Like a Date"
    },
    "text": {
      "ar": "وش تفصيل بسيط ممكن يحول تمشيتنا العادية لموعد رومانسي؟",
      "en": "What little detail could turn an ordinary walk into a romantic date?"
    }
  },
  "story-r7-t10-v3": {
    "title": {
      "ar": "كلام في الطريق",
      "en": "Sweet Words Along the Way"
    },
    "text": {
      "ar": "وش كلمة حب تستانس لو سمعتها مني وإحنا نتمشى سوا؟",
      "en": "What loving words would you enjoy hearing while we walk together?"
    }
  },
  "story-r7-t11-v1": {
    "title": {
      "ar": "نخلي الوقت لنا",
      "en": "Make This Moment Ours"
    },
    "text": {
      "ar": "كيف تحب أدعوك نترك الأشغال شوي ونقضي وقت لنا إحنا؟",
      "en": "How would you like me to invite you to set things aside and spend time together?"
    }
  },
  "story-r7-t11-v2": {
    "title": {
      "ar": "من الزحمة للوناسة",
      "en": "Switching Into Date Mode"
    },
    "text": {
      "ar": "وش لفتة بسيطة مني تساعدك تطلع من جو المسؤوليات وتستانس بموعدنا؟",
      "en": "What little gesture helps you switch off from responsibilities and enjoy our date?"
    }
  },
  "story-r7-t11-v3": {
    "title": {
      "ar": "أمدحك أنت",
      "en": "More Than What You Do"
    },
    "text": {
      "ar": "وش مجاملة ودك تسمعها عن شخصيتك أنت، بعيد عن الشغل والمسؤوليات؟",
      "en": "What would you love me to compliment about who you are, beyond your work and responsibilities?"
    }
  },
  "story-r7-t12-v1": {
    "title": {
      "ar": "صفة تستاهل أمدحها",
      "en": "A Quality Worth Celebrating"
    },
    "text": {
      "ar": "وش صفة فيك ودك ألاحظها وأمدحها أكثر؟",
      "en": "Which quality of yours would you like me to notice and compliment more often?"
    }
  },
  "story-r7-t12-v2": {
    "title": {
      "ar": "كلام من القلب",
      "en": "When a Compliment Means More"
    },
    "text": {
      "ar": "وش يخلي المجاملة بالنسبة لك صادقة ولها معنى، بدل ما تكون كلمة عابرة؟",
      "en": "What makes a compliment feel sincere and meaningful rather than something said in passing?"
    }
  },
  "story-r7-t12-v3": {
    "title": {
      "ar": "غازلني بطريقتي",
      "en": "Flirt With Me My Way"
    },
    "text": {
      "ar": "لو بتعلمني الطريقة اللي تحب أغازلك فيها، وش بتقول لي؟",
      "en": "If you could show me how you enjoy being flirted with, what would you tell me?"
    }
  },
  "story-r7-t13-v1": {
    "title": {
      "ar": "كلمة للحين أثرها",
      "en": "A Compliment That Stayed With You"
    },
    "text": {
      "ar": "وش مجاملة مني من زمان للحين تفرحك كل ما تذكرتها؟",
      "en": "Which compliment I gave you years ago still makes you smile when you remember it?"
    }
  },
  "story-r7-t13-v2": {
    "title": {
      "ar": "غزل يتغير معنا",
      "en": "Flirting Through the Years"
    },
    "text": {
      "ar": "كيف تغير أسلوب الغزل اللي يعجبك من أول زواجنا للحين؟",
      "en": "How has the way you enjoy flirting changed since we first got married?"
    }
  },
  "story-r7-t13-v3": {
    "title": {
      "ar": "أحبك بنفس الطريقة",
      "en": "A Familiar I Love You"
    },
    "text": {
      "ar": "وش طريقة معتادة أعبر فيها عن حبي لك وللحين تحبها مثل أول؟",
      "en": "What's a familiar way I show my love that you still enjoy as much as ever?"
    }
  },
  "story-r7-t14-v1": {
    "title": {
      "ar": "كل ما عرفتك أكثر",
      "en": "The More I Know You"
    },
    "text": {
      "ar": "وش شي فيني صرت تقدره وتشوفه أجمل كل ما عرفتني أكثر؟",
      "en": "What about me have you grown to appreciate as you've gotten to know me better?"
    }
  },
  "story-r7-t14-v2": {
    "title": {
      "ar": "لحظة إعجاب جديدة",
      "en": "A Recent Spark"
    },
    "text": {
      "ar": "تتذكر موقف قريب حسيت فيه بإعجابك فيني من جديد؟ شاركني إذا ودك.",
      "en": "Can you recall a recent moment when you felt drawn to me again? Share it if you'd like."
    }
  },
  "story-r7-t14-v3": {
    "title": {
      "ar": "كأننا تو نغازل بعض",
      "en": "Like We're Flirting for the First Time"
    },
    "text": {
      "ar": "لو بنرجع لجو أول الغزل بيننا، وش ودك أقول لك اليوم؟",
      "en": "If we could revisit that feeling of flirting for the first time, what would you love to hear me say today?"
    }
  },
  "story-r8-t1-v1": {
    "title": {
      "ar": "وقت بعيد عن الجوال",
      "en": "Time Away From Our Phones"
    },
    "text": {
      "ar": "اختاروا وقت يناسبكم هالأسبوع تخلون فيه الجوالات على جنب، واتفقوا وش ودكم تسوون سوا.",
      "en": "Pick a time this week to put your phones aside and enjoy something together."
    }
  },
  "story-r8-t1-v2": {
    "title": {
      "ar": "سهرة بدون شاشات",
      "en": "An Unplugged Evening"
    },
    "text": {
      "ar": "كل واحد يقترح لعبة أو موضوع سالفة لسهرة بدون شاشات، واختاروا اللي يعجبكم الاثنين.",
      "en": "Suggest a game or conversation topic for a screen-free evening and choose one together."
    }
  },
  "story-r8-t1-v3": {
    "title": {
      "ar": "ركن لنا",
      "en": "Our Little Corner"
    },
    "text": {
      "ar": "اختاروا ركن في البيت تقدرون تقعدون فيه على راحتكم الليلة بدون مقاطعات.",
      "en": "Find a comfortable spot at home where you can enjoy tonight without interruptions."
    }
  },
  "story-r8-t2-v1": {
    "title": {
      "ar": "تمشية وقهوة",
      "en": "A Walk and a Coffee"
    },
    "text": {
      "ar": "واحد يختار مكان التمشية والثاني يختار مكان القهوة، وبعدين اتفقوا على يوم يناسبكم.",
      "en": "One of you picks the walking spot, the other picks the café. Find a day that works for both of you."
    }
  },
  "story-r8-t2-v2": {
    "title": {
      "ar": "مشوار فيه اكتشاف",
      "en": "A Little Discovery"
    },
    "text": {
      "ar": "خططوا لمشوار بسيط فيه محطة جديدة على واحد منكم على الأقل.",
      "en": "Plan a little outing with a stop that's new to at least one of you."
    }
  },
  "story-r8-t2-v3": {
    "title": {
      "ar": "سوالف على الطريق",
      "en": "Something to Talk About"
    },
    "text": {
      "ar": "كل واحد يختار سؤال خفيف وده يفتح سالفته في تمشيتكم الجاية.",
      "en": "Pick a lighthearted question each to talk about on your next walk."
    }
  },
  "story-r8-t3-v1": {
    "title": {
      "ar": "فطور من يدينا",
      "en": "Breakfast for Two"
    },
    "text": {
      "ar": "خططوا لفطور سوا. كل واحد يختار شي يحبه ويساعد في تجهيزه.",
      "en": "Plan breakfast together. Each choose something you love and help prepare it."
    }
  },
  "story-r8-t3-v2": {
    "title": {
      "ar": "صباح على رواق",
      "en": "A Slow Morning"
    },
    "text": {
      "ar": "اختاروا صباح يناسبكم تفطرون فيه سوا، واتفقوا مين يجهز القهوة أو الشاي.",
      "en": "Pick a morning for breakfast together and decide who will make the coffee or tea."
    }
  },
  "story-r8-t3-v3": {
    "title": {
      "ar": "قائمة فطورنا",
      "en": "Our Breakfast Menu"
    },
    "text": {
      "ar": "اختاروا ثلاث أشياء تحبونها للفطور، وحددوا متى ودكم تجربون هالقائمة سوا.",
      "en": "Build a breakfast menu with three favorites and decide when you'd enjoy it together."
    }
  },
  "story-r8-t4-v1": {
    "title": {
      "ar": "جلسة في الهوا",
      "en": "An Evening Outdoors"
    },
    "text": {
      "ar": "اختاروا مكان آمن ومريح تقعدون فيه بالهوا، وسووا قائمة صغيرة بالأشياء اللي تحتاجونها.",
      "en": "Choose a safe, comfortable place outdoors and make a little list of what to bring."
    }
  },
  "story-r8-t4-v2": {
    "title": {
      "ar": "مشروب وسالفة",
      "en": "A Drink and a Good Conversation"
    },
    "text": {
      "ar": "كل واحد يقترح مشروب وموضوع للسهرة الجاية برا البيت.",
      "en": "Suggest a drink and a conversation topic each for your next evening outdoors."
    }
  },
  "story-r8-t4-v3": {
    "title": {
      "ar": "تمشية آخر الليل",
      "en": "A Quiet Evening Walk"
    },
    "text": {
      "ar": "رتبوا تمشية مسائية في مكان آمن. واحد يختار الطريق والثاني يقترح الوقت.",
      "en": "Plan a quiet evening walk somewhere safe. One picks the route and the other suggests a time."
    }
  },
  "story-r8-t5-v1": {
    "title": {
      "ar": "طعم أول مرة",
      "en": "Something New to Taste"
    },
    "text": {
      "ar": "اختاروا أكلة للحين ما جربتوها سوا، وقرروا إذا ودكم تطبخونها أو تطلبونها.",
      "en": "Choose a dish you haven't tried together and decide whether to cook it or order it."
    }
  },
  "story-r8-t5-v2": {
    "title": {
      "ar": "مطبخ من بلد ثاني",
      "en": "A Taste of Somewhere New"
    },
    "text": {
      "ar": "كل واحد يقترح أكلات بلد وده يتعرف عليها، واختاروا منها فكرة لعشاكم الجاي.",
      "en": "Each suggest a cuisine you'd like to explore, then choose one for a future dinner."
    }
  },
  "story-r8-t5-v3": {
    "title": {
      "ar": "تذوق في البيت",
      "en": "A Little Tasting at Home"
    },
    "text": {
      "ar": "خططوا لتجربة تذوق في البيت من شيئين ما قد جربتوهم. تأكدوا إنها تناسبكم الاثنين.",
      "en": "Plan a little tasting at home with two unfamiliar foods that are suitable for both of you."
    }
  },
  "story-r8-t6-v1": {
    "title": {
      "ar": "مكان ما زرناه",
      "en": "Somewhere We Haven't Been"
    },
    "text": {
      "ar": "كل واحد يقترح مكان قريب للحين ما رحتوه سوا، واختاروا واحد تزورونه.",
      "en": "Suggest nearby places you haven't visited together and pick one to explore."
    }
  },
  "story-r8-t6-v2": {
    "title": {
      "ar": "نكتشف حي جديد",
      "en": "Explore a New Neighborhood"
    },
    "text": {
      "ar": "اختاروا حي ودكم تكتشفونه سوا، وفكروا بمكان توقفون عنده للقهوة.",
      "en": "Pick a neighborhood you'd like to explore together and think of a place to stop for coffee."
    }
  },
  "story-r8-t6-v3": {
    "title": {
      "ar": "كل واحد له لمسته",
      "en": "Plan It Together"
    },
    "text": {
      "ar": "خططوا لطلعة جديدة، وكل واحد يتولى ترتيب تفصيل واحد فيها.",
      "en": "Plan a new outing with each of you taking care of one detail."
    }
  },
  "story-r8-t7-v1": {
    "title": {
      "ar": "تفصيل من أول موعد",
      "en": "Bring Back Our First Date"
    },
    "text": {
      "ar": "إذا تذكرون أول موعد لكم، اختاروا تفصيلين منه ودكم تعيدونهم قريب.",
      "en": "Think back to your first date and pick two details you'd love to recreate."
    }
  },
  "story-r8-t7-v2": {
    "title": {
      "ar": "أكلة ولحن من زمان",
      "en": "A Taste and a Tune From Our Past"
    },
    "text": {
      "ar": "واحد يختار أكلة من بداياتكم والثاني يختار لحن يذكره بهالأيام.",
      "en": "One picks a dish from your early days and the other picks a tune that brings those memories back."
    }
  },
  "story-r8-t7-v3": {
    "title": {
      "ar": "أول طلعة من جديد",
      "en": "Our First Outing Reimagined"
    },
    "text": {
      "ar": "رتبوا فكرة مستوحاة من أول طلعة لكم بطريقة بسيطة تناسب ميزانيتكم الحين.",
      "en": "Plan a new version of your first outing that feels simple and fits your current budget."
    }
  },
  "story-r8-t8-v1": {
    "title": {
      "ar": "كشتة في البيت",
      "en": "An Indoor Picnic"
    },
    "text": {
      "ar": "اختاروا ركن في البيت وتخيلوا كيف تحولونه لجلسة كشتة بالأشياء الموجودة عندكم.",
      "en": "Pick a corner of your home and imagine turning it into a picnic spot with things you already have."
    }
  },
  "story-r8-t8-v2": {
    "title": {
      "ar": "سناك ولعبة",
      "en": "Snacks and a Game"
    },
    "text": {
      "ar": "كل واحد يختار سناك يحبه، واتفقوا على لعبة خفيفة للسهرة.",
      "en": "Choose a favorite snack each and agree on a fun little game for the evening."
    }
  },
  "story-r8-t8-v3": {
    "title": {
      "ar": "قهوة على الأرض",
      "en": "Coffee on the Cushions"
    },
    "text": {
      "ar": "رتبوا جلسة قهوة أرضية بالبيت، في وقت يناسبكم بعيد عن الأشغال.",
      "en": "Plan a relaxed coffee break on floor cushions, away from your usual tasks."
    }
  },
  "story-r8-t9-v1": {
    "title": {
      "ar": "سهرة تذكرنا بسفرة",
      "en": "A Travel-Inspired Evening"
    },
    "text": {
      "ar": "اختاروا سفرة تحبون ذكرياتها، وخططوا لسهرة فيها أكلة وأجواء تذكركم فيها.",
      "en": "Choose a trip you remember fondly and plan an evening with food and surroundings that bring it back."
    }
  },
  "story-r8-t9-v2": {
    "title": {
      "ar": "صورتين وحكايتين",
      "en": "Two Photos, Two Stories"
    },
    "text": {
      "ar": "كل واحد يختار صورة من سفراتكم ويحكي لشريكه القصة اللي وراها.",
      "en": "Choose a travel photo each and tell your partner the story behind it."
    }
  },
  "story-r8-t9-v3": {
    "title": {
      "ar": "نسافر بخيالنا",
      "en": "A Date Somewhere Far Away"
    },
    "text": {
      "ar": "رتبوا فكرة موعد مستوحاة من بلد تتمنون تزورونه سوا.",
      "en": "Plan a date inspired by a country you'd love to visit together."
    }
  },
  "story-r8-t10-v1": {
    "title": {
      "ar": "طبخة بفريق واحد",
      "en": "Cooking as a Team"
    },
    "text": {
      "ar": "اختاروا وصفة تحبونها، وقسموا تجهيزها بينكم بطريقة تستمتعون فيها.",
      "en": "Pick a recipe you love and find a fun way to share the preparation."
    }
  },
  "story-r8-t10-v2": {
    "title": {
      "ar": "عشاء بلمستين",
      "en": "Dinner With Both Your Touches"
    },
    "text": {
      "ar": "واحد يختار الطبق والثاني يختار طريقة تقديمه وأجواء العشاء.",
      "en": "One of you chooses the dish, the other plans the table and atmosphere."
    }
  },
  "story-r8-t10-v3": {
    "title": {
      "ar": "عشاء بدون تلفزيون",
      "en": "Dinner Without Distractions"
    },
    "text": {
      "ar": "اختاروا ليلة تناسبكم تطبخون فيها شي سهل وتتعشون سوا بدون تلفزيون.",
      "en": "Pick an evening to cook something easy and eat together without the television."
    }
  },
  "story-r8-t11-v1": {
    "title": {
      "ar": "نحجز موعد لنا",
      "en": "Make a Date for Us"
    },
    "text": {
      "ar": "شوفوا وش الوقت المتاح لكم هالأسبوع، وخصصوا منه موعد بسيط يناسبكم الاثنين.",
      "en": "Look at your week and make room for a little date that works for both of you."
    }
  },
  "story-r8-t11-v2": {
    "title": {
      "ar": "موعد صغير بطابع خاص",
      "en": "Make a Little Date Special"
    },
    "text": {
      "ar": "كل واحد يختار تفصيل بسيط يخلي موعدكم القصير له طابع خاص.",
      "en": "Each suggest one small detail that could make a short date feel special."
    }
  },
  "story-r8-t11-v3": {
    "title": {
      "ar": "مين يرتب وش؟",
      "en": "Plan Our Next Date"
    },
    "text": {
      "ar": "اتفقوا مين يتولى ترتيب وقت الموعد الجاي ومين يجهز الجلسة، إذا يناسبكم هالتقسيم.",
      "en": "Decide who will arrange the time for your next date and who will set the scene, if that division suits you."
    }
  },
  "story-r8-t12-v1": {
    "title": {
      "ar": "أغنيتين من البدايات",
      "en": "Two Songs From Our Early Days"
    },
    "text": {
      "ar": "اختاروا أغنيتين تذكركم ببداياتكم واحكوا لبعض وش تعني لكم كل وحدة.",
      "en": "Choose two songs that remind you of your early days and tell each other what they mean to you."
    }
  },
  "story-r8-t12-v2": {
    "title": {
      "ar": "لحن يبدأ سهرتنا",
      "en": "The Soundtrack to Tonight"
    },
    "text": {
      "ar": "كل واحد يختار لحن يذكره بشريكه، واختاروا وش ودكم تسمعون في بداية السهرة.",
      "en": "Pick a tune that reminds you of your partner and decide what you'd like to hear as the evening begins."
    }
  },
  "story-r8-t12-v3": {
    "title": {
      "ar": "قهوة وذكريات",
      "en": "Coffee and Memories"
    },
    "text": {
      "ar": "رتبوا جلسة قهوة يكون فيها كل واحد مختار صورة يحبها ويحكي قصتها.",
      "en": "Plan a coffee date where each of you brings a favorite photo and shares its story."
    }
  },
  "story-r8-t13-v1": {
    "title": {
      "ar": "شي ما جربناه",
      "en": "An Experience Still Waiting"
    },
    "text": {
      "ar": "اختاروا تجربة بسيطة للحين ما سويتوها سوا رغم سنينكم، وحددوا يوم يناسبكم إذا ودكم.",
      "en": "Choose a simple experience you've never shared despite all your years together, and find a day if you'd like."
    }
  },
  "story-r8-t13-v2": {
    "title": {
      "ar": "نجرب شي جديد",
      "en": "Try Something Different"
    },
    "text": {
      "ar": "كل واحد يقترح نشاط جديد يرتاح له، واختاروا واحد يناسبكم الاثنين.",
      "en": "Suggest a new activity each that you'd feel comfortable trying, then pick one that suits you both."
    }
  },
  "story-r8-t13-v3": {
    "title": {
      "ar": "مكان خارج القائمة",
      "en": "Somewhere Off Our Usual List"
    },
    "text": {
      "ar": "خططوا لموعد في مكان غير أماكنكم المعتادة، حتى لو كان قريب من البيت.",
      "en": "Plan a date somewhere outside your usual favorites, even if it's close to home."
    }
  },
  "story-r8-t14-v1": {
    "title": {
      "ar": "مقعد لشخصين",
      "en": "A Seat Just for Two"
    },
    "text": {
      "ar": "تخيلوا مقعد مصمم لكم في مكان تحبونه. كل واحد يضيف تفصيل يخليه أريح، وبعدين سموا المكان. ما يحتاج تنفيذ أو شراء.",
      "en": "Imagine a seat designed for two in a place you love. Each add one cozy detail, then name the spot. No buying or building needed."
    }
  },
  "story-r8-t14-v2": {
    "title": {
      "ar": "غرض من أيام أول",
      "en": "An Object From Our Early Days"
    },
    "text": {
      "ar": "كل واحد يختار غرض يذكره ببداياتكم، ويشارك شريكه قصته في جلسة هادية.",
      "en": "Each choose an object that reminds you of your early days and share its story during a quiet evening."
    }
  },
  "story-r8-t14-v3": {
    "title": {
      "ar": "ذكرى تستاهل احتفال",
      "en": "A Memory Worth Celebrating"
    },
    "text": {
      "ar": "اختاروا ذكرى حلوة تستاهل تحتفلون فيها، واتفقوا على طريقة بسيطة تناسبكم.",
      "en": "Choose a lovely memory worth celebrating and find a simple way to mark it together."
    }
  },
  "story-r9-t1-v1": {
    "title": {
      "ar": "دعوة على راحتك",
      "en": "An Invitation Without Pressure"
    },
    "text": {
      "ar": "يا زوج، اعزم زوجتك على جلسة خاصة لكم. اقترح وقتين وخلها تختار أو تقترح وقت ثاني أو تأجل.",
      "en": "Husband, invite your wife to spend some time together. Suggest two times and let her choose, suggest another, or postpone."
    }
  },
  "story-r9-t1-v2": {
    "title": {
      "ar": "رسالة تخليه يبتسم",
      "en": "A Message to Make Him Smile"
    },
    "text": {
      "ar": "يا زوجة، لو بتقولين لزوجك جملة تخليه يبتسم، وش بتقولين؟ قوليها له إذا ودك، بدون تسجيل.",
      "en": "Wife, what would you say to make your husband smile? Say it aloud if you'd like; there's no need to record it."
    }
  },
  "story-r9-t1-v3": {
    "title": {
      "ar": "ابتسامة وكلمة",
      "en": "A Smile and a Few Words"
    },
    "text": {
      "ar": "وش الكلمة اللي ودك تسمعها مني وأنا أبتسم لك؟",
      "en": "What would you love to hear me say as I smile at you?"
    }
  },
  "story-r9-t2-v1": {
    "title": {
      "ar": "حضورك غير",
      "en": "The Warmth You Bring"
    },
    "text": {
      "ar": "يا زوج، قل لزوجتك وش التفصيل اللي تحبه في حضورها ويخلي المكان ألطف عندك، بدون مقارنة بأحد.",
      "en": "Husband, tell your wife what you love about her presence and how it makes a place feel warmer, without comparing her to anyone."
    }
  },
  "story-r9-t2-v2": {
    "title": {
      "ar": "إشارة خاصة لنا",
      "en": "Our Private Signal"
    },
    "text": {
      "ar": "يا زوجة، اقترحي إشارة تقول لزوجك إنك ودك بوقت معه. اسمعي فكرته واختاروا اللي يناسبكم الاثنين.",
      "en": "Wife, suggest a little signal that means you'd like time together. Hear your husband's idea and choose what suits you both."
    }
  },
  "story-r9-t2-v3": {
    "title": {
      "ar": "نظرة تفهمني",
      "en": "A Look That Says It All"
    },
    "text": {
      "ar": "وش الشعور اللي تحب توصله لك نظراتي وأنا أسمع سوالفك؟",
      "en": "What would you like my expression to convey while I'm listening to you?"
    }
  },
  "story-r9-t3-v1": {
    "title": {
      "ar": "عنوان سهرتنا",
      "en": "Name Our Dream Date"
    },
    "text": {
      "ar": "يا زوج، اختر عنوان لموعد تتمناه مع زوجتك، وخلها تضيف تفصيل على ذوقها. مو لازم تحددون موعد الحين.",
      "en": "Husband, name a date you'd love to share with your wife and invite her to add a detail she'd enjoy. There's no need to schedule it yet."
    }
  },
  "story-r9-t3-v2": {
    "title": {
      "ar": "لفتة كبر معناها",
      "en": "A Gesture That Means More Now"
    },
    "text": {
      "ar": "يا زوجة، احكي لزوجك عن لفتة منه صرتي تقدرينها أكثر مع الوقت. وش اللي خلا معناها يتغير عندك؟",
      "en": "Wife, tell your husband about a gesture you've come to appreciate more over time. What changed its meaning for you?"
    }
  },
  "story-r9-t3-v3": {
    "title": {
      "ar": "بصوت هادي",
      "en": "Softly Spoken"
    },
    "text": {
      "ar": "وش الجملة اللي ودك أقولها لك الحين بصوت هادي؟",
      "en": "What would you love me to say softly to you right now?"
    }
  },
  "story-r9-t4-v1": {
    "title": {
      "ar": "غزل من غير قصد",
      "en": "Unintentional Flirting"
    },
    "text": {
      "ar": "وش تصرف عفوي مني تحسه غزل حتى لو ما كنت أقصد؟",
      "en": "What little thing do I do that feels like flirting even when I don't intend it?"
    }
  },
  "story-r9-t4-v2": {
    "title": {
      "ar": "أحس إنك تبيني",
      "en": "Feeling Loved and Wanted"
    },
    "text": {
      "ar": "وش تصرف مني يخليك تحس إنك محبوب وإن وجودك يفرق معي؟",
      "en": "What do I do that makes you feel loved and genuinely wanted in my life?"
    }
  },
  "story-r9-t4-v3": {
    "title": {
      "ar": "حب فاجأني",
      "en": "Love in an Unexpected Form"
    },
    "text": {
      "ar": "وش طريقة عبرت فيها عن حبي لك وفاجأتك بقد إيش أثرت فيك؟",
      "en": "How have I shown you love in a way that surprised you by how much it meant?"
    }
  },
  "story-r9-t5-v1": {
    "title": {
      "ar": "كلام ما قلته بالبداية",
      "en": "Words I Kept Back"
    },
    "text": {
      "ar": "فيه شي كنت ودك تقوله لي ببداياتنا واستحيت؟ شاركني إذا ودك.",
      "en": "Was there something you wanted to tell me early on but felt too shy to say? Share it if you'd like."
    }
  },
  "story-r9-t5-v2": {
    "title": {
      "ar": "ودي تطول الجلسة",
      "en": "I Wished You'd Stay"
    },
    "text": {
      "ar": "تتذكر أول مرة تمنيت فيها إن جلستنا تطول شوي؟",
      "en": "Do you remember the first time you wished our time together could last a little longer?"
    }
  },
  "story-r9-t5-v3": {
    "title": {
      "ar": "أول مجاملة",
      "en": "That First Compliment"
    },
    "text": {
      "ar": "إذا تذكر أول مرة مدحتك، وش كان شعورك وقتها؟",
      "en": "If you remember the first time I complimented you, how did it make you feel?"
    }
  },
  "story-r9-t6-v1": {
    "title": {
      "ar": "قبل ما أشوفك",
      "en": "Looking Forward to Seeing You"
    },
    "text": {
      "ar": "وش أكثر شي تستانس وأنت تنتظره قبل ما نتقابل؟",
      "en": "What do you most look forward to before we see each other?"
    }
  },
  "story-r9-t6-v2": {
    "title": {
      "ar": "أتحمس لك بعد",
      "en": "I'm Excited Too"
    },
    "text": {
      "ar": "وش التصرف اللي يبين لك إني متحمس أشوفك مثلك؟",
      "en": "What do I do that shows you I'm excited to see you too?"
    }
  },
  "story-r9-t6-v3": {
    "title": {
      "ar": "صرت أنتظر رسايلك",
      "en": "Waiting for Your Messages"
    },
    "text": {
      "ar": "متى لاحظت إنك صرت تفرح وتنتظر رسايلي؟",
      "en": "When did you notice that you had started looking forward to my messages?"
    }
  },
  "story-r9-t7-v1": {
    "title": {
      "ar": "كلام رجعت له",
      "en": "Words I Came Back To"
    },
    "text": {
      "ar": "وش كلام حب مني رجعت قريته أو تذكرته أكثر من مرة؟",
      "en": "What loving words from me have you returned to more than once?"
    }
  },
  "story-r9-t7-v2": {
    "title": {
      "ar": "من ورا الكواليس",
      "en": "Behind the Scenes"
    },
    "text": {
      "ar": "احك لي عن تفصيل رتبته عشان نقضي وقت حلو سوا وما انتبهت له أنا وقتها.",
      "en": "Tell me about something you arranged for us that I didn't notice at the time."
    }
  },
  "story-r9-t7-v3": {
    "title": {
      "ar": "كلمة خلتني أحس إنك فاهمني",
      "en": "You Really Saw Me"
    },
    "text": {
      "ar": "وش شي قلته لك وخلاك تحس إني فاهم شخصيتك من جد؟",
      "en": "What have I said that made you feel I truly understood who you are?"
    }
  },
  "story-r9-t8-v1": {
    "title": {
      "ar": "مفاجأة على ذوقك",
      "en": "A Surprise That Felt Personal"
    },
    "text": {
      "ar": "تتذكر مفاجأة رومانسية مني حسيت إنها على ذوقك بالضبط؟ وش اللي عجبك فيها؟",
      "en": "Can you recall a romantic surprise that felt just right for you? What made it special?"
    }
  },
  "story-r9-t8-v2": {
    "title": {
      "ar": "تفصيل لازم أعرفه",
      "en": "What I Should Know"
    },
    "text": {
      "ar": "لو بأرتب لك موعد مفاجأة، وش أهم تفصيل لازم أنتبه له عشان يعجبك؟",
      "en": "If I planned a surprise date for you, what should I keep in mind to make it something you'd enjoy?"
    }
  },
  "story-r9-t8-v3": {
    "title": {
      "ar": "مفاجأة في بالك",
      "en": "A Surprise You Have in Mind"
    },
    "text": {
      "ar": "فيه فكرة مفاجأة ودك تسويها لي؟ قل لي عنها إذا ما ودك تخليها سر.",
      "en": "Have you got a surprise idea for me? Tell me about it if you don't want to keep it secret."
    }
  },
  "story-r9-t9-v1": {
    "title": {
      "ar": "تفصيل ما يلاحظه غيرك",
      "en": "Something Only You Notice"
    },
    "text": {
      "ar": "وش تفصيل بسيط فيني تنتبه له ويمكن الناس ما يلاحظونه؟",
      "en": "What little thing about me do you notice that other people might miss?"
    }
  },
  "story-r9-t9-v2": {
    "title": {
      "ar": "عادة تعجبك",
      "en": "A Habit With Its Own Charm"
    },
    "text": {
      "ar": "وش عادة عندي تحبها وتشوف إنها جزء من شخصيتي؟",
      "en": "Which habit of mine do you find particularly charming?"
    }
  },
  "story-r9-t9-v3": {
    "title": {
      "ar": "توقف وتبتسم",
      "en": "A Moment of Admiration"
    },
    "text": {
      "ar": "وش شي بسيط أسويه يخليك تبتسم وأنت تطالعني؟",
      "en": "What little thing I do makes you smile when you look at me?"
    }
  },
  "story-r9-t10-v1": {
    "title": {
      "ar": "أول شي أشتاق له",
      "en": "What I Miss First"
    },
    "text": {
      "ar": "إذا غبنا عن بعض، وش أول شي تشتاق له فيني؟",
      "en": "When we're apart, what's the first thing you miss about me?"
    }
  },
  "story-r9-t10-v2": {
    "title": {
      "ar": "لقاء بعد الشوق",
      "en": "Reunited at Last"
    },
    "text": {
      "ar": "إذا التقينا بعد غياب، كيف تحب يكون استقبالي لك؟",
      "en": "When we see each other after time apart, how would you like me to welcome you?"
    }
  },
  "story-r9-t10-v3": {
    "title": {
      "ar": "أقول لك وحشتني",
      "en": "How I'd Say I Miss You"
    },
    "text": {
      "ar": "لو ودك تقول لي إنك مشتاق بس تستحي، وش الرسالة اللي ممكن ترسلها؟",
      "en": "If you missed me but felt shy saying it aloud, what message might you send?"
    }
  },
  "story-r9-t11-v1": {
    "title": {
      "ar": "وقت له طعم خاص",
      "en": "What Makes Our Time Special"
    },
    "text": {
      "ar": "وش الفرق بين جلستنا العادية والوقت اللي تحسه خاص فينا؟",
      "en": "What makes our time together feel special rather than routine?"
    }
  },
  "story-r9-t11-v2": {
    "title": {
      "ar": "وسط الزحمة لك مكان",
      "en": "Making Room for You"
    },
    "text": {
      "ar": "وش لفتة بسيطة تحسسك إن لك مكان في يومي حتى وأنا مشغول؟",
      "en": "What little gesture makes you feel that you have a place in my day, even when I'm busy?"
    }
  },
  "story-r9-t11-v3": {
    "title": {
      "ar": "أكون معك من جد",
      "en": "My Full Attention"
    },
    "text": {
      "ar": "وش شي ودك أتركه على جنب عشان أركز معك وأنت تسولف؟",
      "en": "What could I put aside so you have my full attention when we're talking?"
    }
  },
  "story-r9-t12-v1": {
    "title": {
      "ar": "غزل في نص اليوم",
      "en": "A Compliment Out of the Blue"
    },
    "text": {
      "ar": "وش مجاملة بتفرحك لو قلتها لك فجأة وسط يوم عادي؟",
      "en": "What unexpected compliment from me would brighten an ordinary day?"
    }
  },
  "story-r9-t12-v2": {
    "title": {
      "ar": "بدون انتظار مناسبة",
      "en": "No Special Occasion Needed"
    },
    "text": {
      "ar": "وش وقت عادي في يومك تحب أفاجئك فيه بكلمة غزل؟",
      "en": "What ordinary moment in your day would be a lovely time for a little unexpected flirting?"
    }
  },
  "story-r9-t12-v3": {
    "title": {
      "ar": "عرفت إن كلامي وصلك",
      "en": "I Know You Enjoyed It"
    },
    "text": {
      "ar": "كيف عادة تبين لي إن كلامي الحلو فرحك؟",
      "en": "How do you usually let me know my affectionate words made you happy?"
    }
  },
  "story-r9-t13-v1": {
    "title": {
      "ar": "حنان مألوف",
      "en": "The Care I Still Treasure"
    },
    "text": {
      "ar": "وش لفتة حنان مني للحين تعني لك كثير بعد هالسنين؟",
      "en": "What familiar gesture of affection from me still means a lot after all these years?"
    }
  },
  "story-r9-t13-v2": {
    "title": {
      "ar": "قرب أريح",
      "en": "More Comfortable With Time"
    },
    "text": {
      "ar": "وش شي في قربنا من بعض صار أريح لك مع مرور الوقت؟",
      "en": "What about our closeness has become more comfortable for you over time?"
    }
  },
  "story-r9-t13-v3": {
    "title": {
      "ar": "كلمة ما أمل منها",
      "en": "Words I Never Tire Of"
    },
    "text": {
      "ar": "وش كلمة ودك تسمعها مني اليوم مهما كررتها لك قبل؟",
      "en": "What would you love to hear me say today, no matter how often I've said it before?"
    }
  },
  "story-r9-t14-v1": {
    "title": {
      "ar": "اكتشفت جماله متأخر",
      "en": "Something I Grew to Appreciate"
    },
    "text": {
      "ar": "وش صفة فيني ما انتبهت لقيمتها إلا بعد فترة من زواجنا؟",
      "en": "What quality of mine did you only come to appreciate later in our marriage?"
    }
  },
  "story-r9-t14-v2": {
    "title": {
      "ar": "كأنك تتعرف علي من جديد",
      "en": "Getting to Know Me Again"
    },
    "text": {
      "ar": "تتذكر موقف قريب خلاك تكتشف جانب جديد من شخصيتي؟",
      "en": "Can you remember a recent moment when you discovered a new side of me?"
    }
  },
  "story-r9-t14-v3": {
    "title": {
      "ar": "أحبه فيك أكثر اليوم",
      "en": "Even More Today"
    },
    "text": {
      "ar": "وش تفصيل فيني صار يعجبك اليوم أكثر من أيام بداياتنا؟",
      "en": "What little thing about me do you love even more now than in our early days?"
    }
  },
  "story-r10-t1-v1": {
    "title": {
      "ar": "جلسة على راحتنا",
      "en": "A Comfortable Spot"
    },
    "text": {
      "ar": "اسألوا بعض إذا ودكم تقربون من بعض، وكل واحد يختار المكان اللي يرتاح فيه.",
      "en": "Ask if you'd like to sit closer, and let each person choose a comfortable spot."
    }
  },
  "story-r10-t1-v2": {
    "title": {
      "ar": "وجه لوجه",
      "en": "Face to Face"
    },
    "text": {
      "ar": "إذا ودكم، اجلسوا مقابل بعض وقولوا وش أكثر شي استمتعتوا فيه الليلة.",
      "en": "If you'd both like to, sit facing each other and share what you've enjoyed most tonight."
    }
  },
  "story-r10-t1-v3": {
    "title": {
      "ar": "مكانك المفضل",
      "en": "Sit Where You Feel at Ease"
    },
    "text": {
      "ar": "كل واحد يختار مكان جلوس يريحه، وبعدين رحبوا ببعض بكلمة من القلب.",
      "en": "Find a comfortable place to sit, then welcome each other with a few heartfelt words."
    }
  },
  "story-r10-t2-v1": {
    "title": {
      "ar": "هدية من الخيال",
      "en": "An Imaginary Gift"
    },
    "text": {
      "ar": "كل واحد يهدي شريكه شي من خياله بجملة وحدة: مكان يرتاح فيه أو لحظة يستانس فيها. اسمعوا الهدية بدون تقييم.",
      "en": "Give your partner an imaginary gift in one sentence: a place to rest or a moment to enjoy. Simply listen to each other's gifts."
    }
  },
  "story-r10-t2-v2": {
    "title": {
      "ar": "شكر على موعدنا",
      "en": "Thanks for Today"
    },
    "text": {
      "ar": "كل واحد يشكر شريكه على تفصيل حلو من الوقت اللي قضيتوه سوا اليوم.",
      "en": "Thank your partner for one lovely detail from the time you shared today."
    }
  },
  "story-r10-t2-v3": {
    "title": {
      "ar": "تحية الختام",
      "en": "Our Own Goodbye"
    },
    "text": {
      "ar": "إذا ودكم، اخترعوا تحية خاصة تختمون فيها موعدكم اليوم.",
      "en": "If you'd like, invent your own special way to end today's date."
    }
  },
  "story-r10-t3-v1": {
    "title": {
      "ar": "استقبال بعد غياب",
      "en": "Welcome Home"
    },
    "text": {
      "ar": "قولوا لبعض كيف تحبون يكون استقبالكم بعد الغياب، وجربوا التحية إذا ناسبتكم الاثنين.",
      "en": "Share how you like to be welcomed after time apart, and try it if you're both comfortable."
    }
  },
  "story-r10-t3-v2": {
    "title": {
      "ar": "النبرة تغير الكلام",
      "en": "It's All in the Delivery"
    },
    "text": {
      "ar": "اختاروا جملة عادية وقولوها بنبرتين مختلفتين، مرة بجد ومرة بأسلوب مرح. وش الفرق في إحساسها؟",
      "en": "Choose an ordinary sentence and say it once seriously and once playfully. Notice how different the same words can feel."
    }
  },
  "story-r10-t3-v3": {
    "title": {
      "ar": "حضن ترحيب",
      "en": "A Welcome Hug"
    },
    "text": {
      "ar": "اسألوا بعض إذا ودكم بحضن ترحيب. عادي تختارون سلام بالكلام بدل الحضن.",
      "en": "Ask whether you'd both like a welcome hug. A warm hello is just as welcome."
    }
  },
  "story-r10-t4-v1": {
    "title": {
      "ar": "لحن من الذاكرة",
      "en": "A Tune We Remember"
    },
    "text": {
      "ar": "إذا ودكم، اختاروا أغنية تعرفونها ودندنوا بدايتها لبعض.",
      "en": "If you'd like, choose a song you know and hum its opening to each other."
    }
  },
  "story-r10-t4-v2": {
    "title": {
      "ar": "رقصة بدون موسيقى",
      "en": "A Dance Without Music"
    },
    "text": {
      "ar": "إذا وافقتوا الاثنين، جربوا رقصة هادية بدون موسيقى، أو اكتفوا بجلستكم إذا كانت أريح.",
      "en": "If you both agree, try a gentle dance without music, or stay seated if that feels better."
    }
  },
  "story-r10-t4-v3": {
    "title": {
      "ar": "أغنية لهاللحظة",
      "en": "A Song for This Moment"
    },
    "text": {
      "ar": "كل واحد يختار أغنية تناسب أجواء جلستكم الحين ويقول ليه اختارها.",
      "en": "Choose a song that suits this moment together and explain why."
    }
  },
  "story-r10-t5-v1": {
    "title": {
      "ar": "يمكن أستحي أقولها",
      "en": "A Little Shy to Say It"
    },
    "text": {
      "ar": "إذا ودكم، كملوا هالجملة لبعض: «يمكن أستحي أقولها، بس أحب فيك…».",
      "en": "If you'd like, finish this sentence for each other: “I'm a little shy to say it, but I love the way you…”"
    }
  },
  "story-r10-t5-v2": {
    "title": {
      "ar": "كلام على طبيعتنا",
      "en": "Love in Our Own Words"
    },
    "text": {
      "ar": "قولوا لبعض كلمة حب بطريقتكم المعتادة. ما يحتاج تكون مثالية.",
      "en": "Say something loving in your own words. It doesn't have to be perfect."
    }
  },
  "story-r10-t5-v3": {
    "title": {
      "ar": "غزل على ذوقك",
      "en": "Your Kind of Flirting"
    },
    "text": {
      "ar": "اسألوا بعض إذا تفضلون الغزل المباشر أو التلميح، وجربوا الأسلوب اللي يناسبكم إذا ودكم.",
      "en": "Ask whether your partner enjoys direct or subtle flirting, and try their preferred style if you both like."
    }
  },
  "story-r10-t6-v1": {
    "title": {
      "ar": "نرقص على مهَل",
      "en": "Move to Our Own Tune"
    },
    "text": {
      "ar": "إذا ودكم الاثنين ترقصون، اختاروا لحن تحبونه وتحركوا على راحتكم.",
      "en": "If you'd both like to dance, choose a tune you love and move at your own pace."
    }
  },
  "story-r10-t6-v2": {
    "title": {
      "ar": "أغنية لأول رقصة",
      "en": "A Song for Our First Dance"
    },
    "text": {
      "ar": "تخيلوا أول رقصة لكم سوا، وكل واحد يختار الأغنية اللي تناسبها في خياله.",
      "en": "Imagine your first dance together and each choose the song you'd want playing."
    }
  },
  "story-r10-t6-v3": {
    "title": {
      "ar": "تعال نرقص؟",
      "en": "May I Have This Dance?"
    },
    "text": {
      "ar": "كل واحد يجرب يدعو شريكه لرقصة بجملة لطيفة. مو لازم توافقون أو تنفذون الدعوة.",
      "en": "Try inviting your partner to dance with a sweet line. There's no obligation to accept or actually dance."
    }
  },
  "story-r10-t7-v1": {
    "title": {
      "ar": "إطار لهاللحظة",
      "en": "Frame This Moment"
    },
    "text": {
      "ar": "تخيلوا إن هاللحظة داخل صورة. كل واحد يختار تفصيل يحب يبقى فيها وتفصيل يفضل يتركه براها، ويقول السبب.",
      "en": "Imagine framing this moment like a photograph. Choose one detail to keep and one to leave outside, and explain why."
    }
  },
  "story-r10-t7-v2": {
    "title": {
      "ar": "يد بيد في السالفة",
      "en": "Hold Hands While We Talk"
    },
    "text": {
      "ar": "اسألوا بعض إذا ودكم تمسكون يدين بعض في السالفة الجاية. إذا أحد ما وده، كملوا سوالفكم عادي.",
      "en": "Ask if you'd like to hold hands during your next conversation. If either of you would rather not, simply keep talking."
    }
  },
  "story-r10-t7-v3": {
    "title": {
      "ar": "حنان على ذوقنا",
      "en": "Affection We Both Enjoy"
    },
    "text": {
      "ar": "كل واحد يوصف لفتة حنان يحبها من شريكه، ويسمع وش يناسب الثاني.",
      "en": "Describe a gesture of affection you enjoy and listen to what your partner prefers."
    }
  },
  "story-r10-t8-v1": {
    "title": {
      "ar": "من رسايلنا القديمة",
      "en": "An Old Love Note"
    },
    "text": {
      "ar": "تذكروا رسالة حب قديمة، وكل واحد يشارك جملة منها أو معناها إذا ما يذكر الكلمات.",
      "en": "Recall an old love note and share a line or its meaning if you don't remember the exact words."
    }
  },
  "story-r10-t8-v2": {
    "title": {
      "ar": "أول رسالة لو كتبناها اليوم",
      "en": "Our First Text, Reimagined"
    },
    "text": {
      "ar": "تخيلوا إنكم تو تعرفتوا على بعض. وش أول رسالة غزل بيرسلها كل واحد اليوم؟",
      "en": "Imagine you've just met. What first flirtatious message would you each send today?"
    }
  },
  "story-r10-t8-v3": {
    "title": {
      "ar": "لو أرسل لك الحين",
      "en": "If I Texted You Right Now"
    },
    "text": {
      "ar": "كل واحد يكمل لشريكه: «لو أرسل لك رسالة الحين، بقول لك…». قولوا الكلام بدون ما تحتاجون ترسلونه.",
      "en": "Finish this for your partner: “If I texted you right now, I'd say…” No need to actually send anything."
    }
  },
  "story-r10-t9-v1": {
    "title": {
      "ar": "الجوال على جنب",
      "en": "Just Us, No Phones"
    },
    "text": {
      "ar": "إذا يناسبكم، خلوا الجوالات على جنب بعد هالبطاقة وسولفوا عن شي تحبونه في جلستكم سوا.",
      "en": "If it suits you both, put your phones aside after this card and talk about what you enjoy about being together."
    }
  },
  "story-r10-t9-v2": {
    "title": {
      "ar": "وش يريحك الليلة؟",
      "en": "What Would Feel Good Tonight?"
    },
    "text": {
      "ar": "اسألوا بعض وش لفتة الاهتمام اللي تفرحكم الليلة، وجربوا شي يناسبكم الاثنين إذا ودكم.",
      "en": "Ask what would help each of you feel cared for tonight, then try something you both enjoy if you'd like."
    }
  },
  "story-r10-t9-v3": {
    "title": {
      "ar": "أحلى لحظة اليوم",
      "en": "Today's Brightest Moment"
    },
    "text": {
      "ar": "اجلسوا بالطريقة اللي تريحكم، وكل واحد يحكي أحلى لحظة صارت له اليوم.",
      "en": "Get comfortable and tell each other about the best moment of your day."
    }
  },
  "story-r10-t10-v1": {
    "title": {
      "ar": "شي اشتقت له",
      "en": "Something I've Missed"
    },
    "text": {
      "ar": "كل واحد يذكر شي اشتاق له في جلساتكم، واختاروا شي ودكم ترجعونه الليلة.",
      "en": "Share something you've missed about your time together and choose one thing to bring back tonight."
    }
  },
  "story-r10-t10-v2": {
    "title": {
      "ar": "حضن بعد الزحمة",
      "en": "A Hug After a Busy Day"
    },
    "text": {
      "ar": "إذا ودكم، اسألوا بعض عن حضن بعد يوم زحمة. تقدرون تختارون جلسة هادية بدل الحضن.",
      "en": "If you'd like, ask each other about a hug after a busy day. A quiet sit together is fine too."
    }
  },
  "story-r10-t10-v3": {
    "title": {
      "ar": "حلو إننا لقينا وقت",
      "en": "I'm Glad We're Here"
    },
    "text": {
      "ar": "كملوا لبعض: «حلو إننا لقينا وقت لبعض لأن…» واذكروا سبب من قلبكم.",
      "en": "Complete this for each other: “I'm glad we found time for us because…” Share a genuine reason."
    }
  },
  "story-r10-t11-v1": {
    "title": {
      "ar": "الأشغال بعدين",
      "en": "Let the Chores Wait"
    },
    "text": {
      "ar": "إذا تقدرون تخلون الأشغال شوي، قولوا لبعض وش السالفة اللي ودكم تستمتعون فيها الحين.",
      "en": "If you can set your tasks aside, tell each other what you'd enjoy talking about now."
    }
  },
  "story-r10-t11-v2": {
    "title": {
      "ar": "هدوء معك",
      "en": "Quiet With You"
    },
    "text": {
      "ar": "إذا ودكم الاثنين، خذوا لحظة هدوء سوا. ممكن تمسكون يدين بعض إذا يناسبكم.",
      "en": "If you'd both like to, enjoy a quiet moment together and hold hands only if you're comfortable."
    }
  },
  "story-r10-t11-v3": {
    "title": {
      "ar": "أحبك بعيد عن المسؤوليات",
      "en": "Love Beyond the To-Do List"
    },
    "text": {
      "ar": "كل واحد يقول لشريكه جملة حب عن شخصيته، بعيد عن الشغل والمسؤوليات.",
      "en": "Say something loving about who your partner is, beyond chores and responsibilities."
    }
  },
  "story-r10-t12-v1": {
    "title": {
      "ar": "وش يناسبك الحين؟",
      "en": "Close or Comfortable?"
    },
    "text": {
      "ar": "اسألوا بعض وش أريح لكم الحين: حضن، جلسة قريبة أو كل واحد في مكانه. اختاروا اللي يناسبكم.",
      "en": "Ask what feels best right now: a hug, sitting close, or staying where you are. Choose what suits you both."
    }
  },
  "story-r10-t12-v2": {
    "title": {
      "ar": "وجودك فرق معي",
      "en": "You Made a Difference Today"
    },
    "text": {
      "ar": "كل واحد يكمل: «وجودك اليوم فرق معي لأن…» ويحكي موقف يوضح كلامه.",
      "en": "Finish “Your presence made a difference today because…” with a real example."
    }
  },
  "story-r10-t12-v3": {
    "title": {
      "ar": "شكر بنظرة",
      "en": "A Quiet Thank You"
    },
    "text": {
      "ar": "إذا ودكم، طالعوا بعض وقولوا كلمة شكر بصوت هادي عن شي له معنى عندكم.",
      "en": "If you're comfortable, look at each other and quietly say thank you for something meaningful."
    }
  },
  "story-r10-t13-v1": {
    "title": {
      "ar": "ابتسامة من أيام أول",
      "en": "A Smile That Takes Us Back"
    },
    "text": {
      "ar": "إذا ودكم، تبادلوا نظرة وابتسامة، وقولوا وش ذكرى من بداياتكم رجعت لكم.",
      "en": "If you'd like, exchange a look and a smile and share an early memory it brings back."
    }
  },
  "story-r10-t13-v2": {
    "title": {
      "ar": "لو تقابلنا اليوم",
      "en": "If We Met Today"
    },
    "text": {
      "ar": "تخيلوا إنكم تقابلتوا اليوم لأول مرة. وش بيقول كل واحد للثاني؟",
      "en": "Imagine meeting for the first time today. What would you say to each other?"
    }
  },
  "story-r10-t13-v3": {
    "title": {
      "ar": "رقصة من ذكرياتنا",
      "en": "A Dance From Our Memories"
    },
    "text": {
      "ar": "اسألوا بعض إذا ودكم برقصة هادية تذكركم ببداياتكم، أو تكتفون بتذكر اللحظة.",
      "en": "Ask if you'd enjoy a gentle dance that brings back your early days, or simply reminisce together."
    }
  },
  "story-r10-t14-v1": {
    "title": {
      "ar": "أقدّر قربك",
      "en": "What I Treasure About Being Close"
    },
    "text": {
      "ar": "كملوا لبعض: «بعد هالسنين، أكثر شي أقدره في قربك هو…».",
      "en": "Finish for each other: “After all these years, what I treasure most about being close to you is…”"
    }
  },
  "story-r10-t14-v2": {
    "title": {
      "ar": "تحية حب جديدة",
      "en": "A New Loving Hello"
    },
    "text": {
      "ar": "اخترعوا تحية حب تناسب علاقتكم اليوم، واختاروا شي يفرحكم الاثنين.",
      "en": "Invent an affectionate greeting that fits your relationship today and feels good to both of you."
    }
  },
  "story-r10-t14-v3": {
    "title": {
      "ar": "شعور نختم فيه",
      "en": "A Feeling to Take With Us"
    },
    "text": {
      "ar": "قولوا لبعض شعور حلو من الليلة. وإذا ودكم الاثنين، اختموا البطاقة بحضن أو كلمة حب.",
      "en": "Share a lovely feeling from tonight. If you both want to, finish with a hug or loving words."
    }
  },
  "story-r11-t1-v1": {
    "title": {
      "ar": "أحبك على ذوقك",
      "en": "Love in Your Language"
    },
    "text": {
      "ar": "وش الطريقة اللي تحب أقول لك فيها أحبك وتحس بمعناها من جد؟",
      "en": "How do you most like to hear me say I love you so that the words really mean something to you?"
    }
  },
  "story-r11-t1-v2": {
    "title": {
      "ar": "كلمة عفوية أو رسالة؟",
      "en": "Spoken or Written?"
    },
    "text": {
      "ar": "تحب كلام الحب يجي بعفوية وسط يومنا أو في رسالة أكتبها لك من القلب؟ وليه؟",
      "en": "Do you prefer spontaneous loving words or a heartfelt written note? Why?"
    }
  },
  "story-r11-t1-v3": {
    "title": {
      "ar": "كلمتنا الخاصة",
      "en": "Our Special Words"
    },
    "text": {
      "ar": "وش عبارة خاصة بيننا ودك تسمعها مني أكثر؟",
      "en": "What little expression that belongs to us would you love to hear me use more often?"
    }
  },
  "story-r11-t2-v1": {
    "title": {
      "ar": "كيف أعزمك؟",
      "en": "Your Kind of Invitation"
    },
    "text": {
      "ar": "إذا ودك بموعد رومانسي، وش الطريقة اللي تحب أعزمك فيها؟",
      "en": "When you're in the mood for a romantic date, how would you like me to invite you?"
    }
  },
  "story-r11-t2-v2": {
    "title": {
      "ar": "شوق من غير كلام",
      "en": "A Little Sign I Miss You"
    },
    "text": {
      "ar": "وش لفتة بسيطة مني توصل لك إني مشتاق لك، حتى لو ما قلتها؟",
      "en": "What little gesture from me would tell you I miss you, even without the words?"
    }
  },
  "story-r11-t2-v3": {
    "title": {
      "ar": "مفاجأة أو تخطيط سوا؟",
      "en": "A Surprise or a Shared Plan?"
    },
    "text": {
      "ar": "إذا بنرتب موعد، تحب أفاجئك فيه أو نخطط له سوا؟ قل لي وش يناسبك.",
      "en": "Would you prefer a surprise date or planning it together? Tell me what feels right."
    }
  },
  "story-r11-t3-v1": {
    "title": {
      "ar": "متى تحب الحضن؟",
      "en": "When a Hug Feels Right"
    },
    "text": {
      "ar": "في أي موقف تحب أعرض عليك حضن، إذا كنت مرتاح له؟",
      "en": "When would you most appreciate being offered a hug, if you're comfortable with one?"
    }
  },
  "story-r11-t3-v2": {
    "title": {
      "ar": "أسألك أول",
      "en": "Before I Offer a Hug"
    },
    "text": {
      "ar": "إذا ما عرفت وش مزاجك، كيف تحب أسألك إذا ودك بحضن؟",
      "en": "When I'm not sure how you're feeling, how would you like me to ask whether you want a hug?"
    }
  },
  "story-r11-t3-v3": {
    "title": {
      "ar": "حضن له معنى",
      "en": "A Hug That Feels Caring"
    },
    "text": {
      "ar": "إذا كنت تحب الحضن، وش اللي يخليه بالنسبة لك لفتة اهتمام؟",
      "en": "If you enjoy hugs, what makes one feel especially caring to you?"
    }
  },
  "story-r11-t4-v1": {
    "title": {
      "ar": "لاحظ اختياري",
      "en": "Notice My Choice"
    },
    "text": {
      "ar": "وش قرار أو اختيار سويته اليوم وودك ألاحظ الشي الحلو فيه؟",
      "en": "What choice you made today would you love me to notice and appreciate?"
    }
  },
  "story-r11-t4-v2": {
    "title": {
      "ar": "صفة تستاهل كلمة",
      "en": "Something Worth Saying Out Loud"
    },
    "text": {
      "ar": "وش صفة فيك ودك تسمع مني كلام تقدير عنها أكثر؟",
      "en": "Which quality of yours would you love me to appreciate aloud more often?"
    }
  },
  "story-r11-t4-v3": {
    "title": {
      "ar": "ابتسامة ما تنخبى",
      "en": "That Smile You Can't Hide"
    },
    "text": {
      "ar": "وش نوع الغزل اللي يخليك تبتسم حتى لو حاولت تخبي ابتسامتك؟",
      "en": "What kind of flirting makes you smile even when you try to hide it?"
    }
  },
  "story-r11-t5-v1": {
    "title": {
      "ar": "كلمة نتشجع نقولها",
      "en": "Words We Can Try"
    },
    "text": {
      "ar": "وش عبارة حب ودك نجرب نقولها لبعض على راحتنا، إذا ناسبتنا الاثنين؟",
      "en": "What affectionate phrase would you like us to try saying when we both feel comfortable?"
    }
  },
  "story-r11-t5-v2": {
    "title": {
      "ar": "إذا خجلت",
      "en": "When I Get Shy"
    },
    "text": {
      "ar": "لو ارتبكت وأنا أعبر لك عن إعجابي، كيف تحب نتعامل مع هاللحظة؟",
      "en": "If I get shy while expressing my admiration, how would you like us to handle that moment?"
    }
  },
  "story-r11-t5-v3": {
    "title": {
      "ar": "أطلب وقت لنا",
      "en": "Ask for a Little Romance"
    },
    "text": {
      "ar": "وش يساعدك ترتاح وأنت تقول لي إنك ودك بوقت رومانسي سوا؟",
      "en": "What would help you feel comfortable telling me you'd like some romantic time together?"
    }
  },
  "story-r11-t6-v1": {
    "title": {
      "ar": "نفهم إشارات بعض",
      "en": "Understand Each Other's Signals"
    },
    "text": {
      "ar": "كيف نقول لبعض بوضوح إذا ودنا نتقرب أو نحتاج مساحة لحالنا؟",
      "en": "How can we clearly tell each other when we'd welcome closeness or need some space?"
    }
  },
  "story-r11-t6-v2": {
    "title": {
      "ar": "نسأل بدل ما نفترض",
      "en": "Ask, Don't Assume"
    },
    "text": {
      "ar": "وش لفتة رومانسية تفضل نسأل بعض عنها قبل ما نبادر فيها؟",
      "en": "Which romantic gesture would you prefer us to ask about rather than assume is welcome?"
    }
  },
  "story-r11-t6-v3": {
    "title": {
      "ar": "نغير الخطة براحتنا",
      "en": "Free to Change the Plan"
    },
    "text": {
      "ar": "إذا أحدنا ما ارتاح لفكرة أو نشاط، كيف نقدر نغيره بطريقة تريحنا الاثنين؟",
      "en": "If either of us feels uncomfortable with an idea or activity, how can we change it in a way that works for both?"
    }
  },
  "story-r11-t7-v1": {
    "title": {
      "ar": "مفاجأة قريبة",
      "en": "A Little Surprise to Look Forward To"
    },
    "text": {
      "ar": "وش فكرة رومانسية بسيطة ودك أفاجئك فيها يوم من الأيام؟",
      "en": "What's a simple romantic surprise you'd love me to plan someday?"
    }
  },
  "story-r11-t7-v2": {
    "title": {
      "ar": "تفاصيل تفرق",
      "en": "The Details That Make It Special"
    },
    "text": {
      "ar": "وش الأشياء اللي لازم أراعيها عشان تكون مفاجأتي مناسبة لذوقك ووقتك؟",
      "en": "What should I consider to make a surprise fit your tastes and your schedule?"
    }
  },
  "story-r11-t7-v3": {
    "title": {
      "ar": "في البيت أو برا؟",
      "en": "At Home or Out?"
    },
    "text": {
      "ar": "لو بنرتب مفاجأة رومانسية، تفضل تكون في البيت أو برا؟ وليه؟",
      "en": "Would you prefer a romantic surprise at home or somewhere out? Why?"
    }
  },
  "story-r11-t8-v1": {
    "title": {
      "ar": "أول لحظة بعد الغياب",
      "en": "The First Moment Back"
    },
    "text": {
      "ar": "إذا رجعت لك بعد غياب، وش تحب أبدأ فيه لما نتقابل؟",
      "en": "When we see each other after time apart, how would you love me to greet you?"
    }
  },
  "story-r11-t8-v2": {
    "title": {
      "ar": "استقبال يبين اهتمامي",
      "en": "A Welcome That Shows You Matter"
    },
    "text": {
      "ar": "كيف تحب أستقبلك عشان تحس إني مهتم بوقتنا سوا؟",
      "en": "How could I welcome you in a way that shows I value our time together?"
    }
  },
  "story-r11-t8-v3": {
    "title": {
      "ar": "تحية بدون استعجال",
      "en": "An Unhurried Hello"
    },
    "text": {
      "ar": "وش تفصيل في استقبالنا لبعض ودك نستمتع فيه أكثر بدل الاستعجال؟",
      "en": "What little part of our greeting would you love to enjoy without rushing?"
    }
  },
  "story-r11-t9-v1": {
    "title": {
      "ar": "لفتة اختفت مع الزحمة",
      "en": "An Affectionate Gesture We Miss"
    },
    "text": {
      "ar": "فيه حركة حب صارت أقل مع انشغالنا وودك ترجع بيننا؟",
      "en": "Is there a loving little gesture that's become less frequent and that you'd like us to bring back?"
    }
  },
  "story-r11-t9-v2": {
    "title": {
      "ar": "نبادر بعفوية",
      "en": "Bring Back the Spontaneity"
    },
    "text": {
      "ar": "وش شي حلو كنا نسويه بعفوية وودك نرجع نسويه إذا جا على بالنا؟",
      "en": "What's something sweet we used to do naturally that you'd love us to do again?"
    }
  },
  "story-r11-t9-v3": {
    "title": {
      "ar": "عادة نرجع لها هالأسبوع",
      "en": "One Little Habit to Bring Back"
    },
    "text": {
      "ar": "لو اخترنا عادة رومانسية وحدة نرجع لها هالأسبوع، وش بتختار؟",
      "en": "If we brought back one romantic habit this week, which would you choose?"
    }
  },
  "story-r11-t10-v1": {
    "title": {
      "ar": "أنسى الوقت معك",
      "en": "Lose Track of Time Together"
    },
    "text": {
      "ar": "وش الشي اللي يخلينا نندمج في جلستنا وننسى الوقت وإحنا سوا؟",
      "en": "What makes us so absorbed in being together that we lose track of time?"
    }
  },
  "story-r11-t10-v2": {
    "title": {
      "ar": "ليلة بدون قائمة مهام",
      "en": "An Evening With No To-Do List"
    },
    "text": {
      "ar": "لو ما عندنا أشغال نناقشها، كيف ودك تكون سهرتنا؟",
      "en": "If we had no chores or responsibilities to discuss, how would you love to spend the evening?"
    }
  },
  "story-r11-t10-v3": {
    "title": {
      "ar": "مبادرة تخلي الليلة غير",
      "en": "Make Tonight Feel Special"
    },
    "text": {
      "ar": "وش لفتة بسيطة تتمنى أبادر فيها عشان يكون لهالليلة طعم خاص؟",
      "en": "What little gesture from me would help make tonight feel special?"
    }
  },
  "story-r11-t11-v1": {
    "title": {
      "ar": "متى يناسبك الموعد؟",
      "en": "Find the Right Time"
    },
    "text": {
      "ar": "متى تحب أفتح معك فكرة موعد لنا هالأسبوع، عشان يكون الوقت مناسب لك؟",
      "en": "When would be a good time this week to talk about planning a date together?"
    }
  },
  "story-r11-t11-v2": {
    "title": {
      "ar": "رسالة وسط الزحمة",
      "en": "A Sweet Message on a Busy Day"
    },
    "text": {
      "ar": "وش رسالة رومانسية بسيطة تفرحك لو وصلتك مني وسط انشغالك؟",
      "en": "What sweet romantic message would brighten your day when you're busy?"
    }
  },
  "story-r11-t11-v3": {
    "title": {
      "ar": "دعوة فيها حماس وراحة",
      "en": "An Invitation Without Expectations"
    },
    "text": {
      "ar": "كيف نخلي دعوتنا لبعض للموعد فيها حماس، وبنفس الوقت عادي نأجل إذا احتجنا؟",
      "en": "How can we make a date invitation exciting while leaving room to postpone if needed?"
    }
  },
  "story-r11-t12-v1": {
    "title": {
      "ar": "وقت نحافظ عليه",
      "en": "Make Space Each Week"
    },
    "text": {
      "ar": "وش وقت يناسب ظروفنا ونقدر نخصصه لبعض كل أسبوع، بدون ما يصير عبء علينا؟",
      "en": "When could we realistically make space for each other every week without turning it into an obligation?"
    }
  },
  "story-r11-t12-v2": {
    "title": {
      "ar": "انتباهي لك",
      "en": "My Attention Is Yours"
    },
    "text": {
      "ar": "وش تصرف مني يخليك تحس إن وقتنا سوا له الأولوية وقت الجلسة؟",
      "en": "What would show you that our time together has my full attention?"
    }
  },
  "story-r11-t12-v3": {
    "title": {
      "ar": "ما ننتظر مناسبة",
      "en": "No Occasion Needed"
    },
    "text": {
      "ar": "كيف نقول لبعض إننا ودنا بموعد قريب بدل ما ننتظر مناسبة خاصة؟",
      "en": "How can we tell each other we'd like a date soon without waiting for a special occasion?"
    }
  },
  "story-r11-t13-v1": {
    "title": {
      "ar": "كمل كلامي إذا ودك",
      "en": "Finish My Sentence If You Like"
    },
    "text": {
      "ar": "ابدأ بجملة حب من اختيارك، وخل شريكك يكملها إذا وده أو يكتفي بابتسامة.",
      "en": "Start a loving sentence of your own and let your partner finish it if they'd like, or simply smile."
    }
  },
  "story-r11-t13-v2": {
    "title": {
      "ar": "شي يبقى مهما كبرنا",
      "en": "Something to Keep Through the Years"
    },
    "text": {
      "ar": "وش عادة رومانسية بيننا ودك نحافظ عليها مهما تغيرت أعمارنا وظروفنا؟",
      "en": "What romantic habit of ours would you love to keep as we grow older and life changes?"
    }
  },
  "story-r11-t13-v3": {
    "title": {
      "ar": "مجاملة تناسبني اليوم",
      "en": "A Compliment for Who I Am Now"
    },
    "text": {
      "ar": "وش مجاملة عن شخصيتك اليوم تحب تسمعها مني أكثر من مجاملات البدايات؟",
      "en": "What compliment about who you are today would mean more to you than the ones from our early days?"
    }
  },
  "story-r11-t14-v1": {
    "title": {
      "ar": "أسماء من لغتنا",
      "en": "A Language Just for Us"
    },
    "text": {
      "ar": "لو بنخترع اسمين خاصين فينا لبداية موعدنا وختامه، وش بتسمي كل لحظة؟",
      "en": "If we invented our own names for the beginning and end of a date, what would you call each moment?"
    }
  },
  "story-r11-t14-v2": {
    "title": {
      "ar": "فكرة موعد جديدة",
      "en": "A Date Idea I Haven't Shared"
    },
    "text": {
      "ar": "وش فكرة لموعد للحين ما قد اقترحتها علي وودك نجربها؟",
      "en": "What's a date idea you haven't suggested to me yet that you'd love us to try?"
    }
  },
  "story-r11-t14-v3": {
    "title": {
      "ar": "لسه نعرف بعض",
      "en": "Still More to Discover"
    },
    "text": {
      "ar": "وش جانب جديد في شخصيتك أو اهتماماتك ودك أتعرف عليه بهالمرحلة من علاقتنا؟",
      "en": "What new side of you or your interests would you love me to discover at this stage of our relationship?"
    }
  },
  "story-r12-t1-v1": {
    "title": {
      "ar": "باقي الليلة على مزاجنا",
      "en": "The Rest of Tonight"
    },
    "text": {
      "ar": "كل واحد يقترح شي يستانس لو كمل فيه الليلة، واختاروا اللي يناسبكم الاثنين.",
      "en": "Each suggest something you'd enjoy for the rest of tonight, then choose what works for both of you."
    }
  },
  "story-r12-t1-v2": {
    "title": {
      "ar": "سوالف بعيد عن الشاشات",
      "en": "A Screen-Free Conversation"
    },
    "text": {
      "ar": "إذا ودكم، خلوا الجوالات على جنب بعد اللعبة واختاروا موضوع سالفة يحمسكم الاثنين.",
      "en": "If you'd like, put your phones aside after the game and choose something you'd both love to talk about."
    }
  },
  "story-r12-t1-v3": {
    "title": {
      "ar": "وش عجبك الليلة؟",
      "en": "A Favorite Part of Tonight"
    },
    "text": {
      "ar": "اختاروا مكان مريح تقعدون فيه، وكل واحد يقول وش أكثر شي عجبه في الليلة.",
      "en": "Find a comfortable place to sit and tell each other what you enjoyed most about tonight."
    }
  },
  "story-r12-t2-v1": {
    "title": {
      "ar": "رقصة الختام",
      "en": "One Last Dance"
    },
    "text": {
      "ar": "إذا ودكم الاثنين، اعزموا بعض على رقصة هادية واختاروا لحنها سوا.",
      "en": "If you both feel like dancing, invite each other to a gentle dance and pick the tune together."
    }
  },
  "story-r12-t2-v2": {
    "title": {
      "ar": "أغنية لموعدنا الجاي",
      "en": "A Song for Our Next Date"
    },
    "text": {
      "ar": "كل واحد يختار أغنية ودّه يسمعها مع شريكه في الموعد الجاي ويقول ليه.",
      "en": "Choose a song you'd love to share on your next date and explain why."
    }
  },
  "story-r12-t2-v3": {
    "title": {
      "ar": "رقصة أو سالفة؟",
      "en": "A Dance or a Conversation?"
    },
    "text": {
      "ar": "اسألوا بعض إذا ودكم برقصة أو جلسة سوالف أو راحة، واختاروا اللي يناسبكم.",
      "en": "Ask whether you'd prefer a dance, a conversation, or some rest, and choose together."
    }
  },
  "story-r12-t3-v1": {
    "title": {
      "ar": "كلمة تبقى معك",
      "en": "Words to Remember"
    },
    "text": {
      "ar": "كل واحد يقول لشريكه كلمة حب يتمنى تظل في باله بعد الليلة.",
      "en": "Tell your partner something loving you'd like them to remember after tonight."
    }
  },
  "story-r12-t3-v2": {
    "title": {
      "ar": "لحظة قربتنا",
      "en": "A Moment That Brought Us Closer"
    },
    "text": {
      "ar": "إذا فيه لحظة من اللعبة حسيتوا فيها بالقرب من بعض، احكوها لبعض واذكروا وش خلاها مميزة.",
      "en": "If there was a moment in the game when you felt close, tell each other what made it special."
    }
  },
  "story-r12-t3-v3": {
    "title": {
      "ar": "اكتشفت عنك",
      "en": "Something I Learned About You"
    },
    "text": {
      "ar": "كملوا لبعض: «الليلة اكتشفت عنك…» بشي حلو ما كنتوا تعرفونه قبل.",
      "en": "Finish for each other: “Tonight I learned something new about you…” Share a lovely discovery."
    }
  },
  "story-r12-t4-v1": {
    "title": {
      "ar": "حضن أو قبلة أو كلمة",
      "en": "A Hug, a Kiss, or a Few Words"
    },
    "text": {
      "ar": "إذا ودكم، اسألوا بعض إذا تفضلون حضن أو قبلة أو كلمة حب. عادي ما تختارون أي شي.",
      "en": "If you'd like, ask whether you'd prefer a hug, a kiss, or some loving words. Choosing none is fine too."
    }
  },
  "story-r12-t4-v2": {
    "title": {
      "ar": "حنان على راحتنا",
      "en": "Affection at Our Own Pace"
    },
    "text": {
      "ar": "كل واحد يقول وش لفتة الحنان اللي تناسبه الحين. إذا اتفقتوا عليها، جربوها بدون استعجال.",
      "en": "Share what kind of affection feels right now. If you both agree, enjoy it at your own pace."
    }
  },
  "story-r12-t4-v3": {
    "title": {
      "ar": "نبقى في هاللحظة",
      "en": "Stay in This Moment"
    },
    "text": {
      "ar": "قولوا لبعض كلمة حب، وبعدين اسألوا إذا ودكم تكملون جلستكم أو تختمونها.",
      "en": "Exchange a few loving words, then ask whether you'd like to stay together a little longer or call it a night."
    }
  },
  "story-r12-t5-v1": {
    "title": {
      "ar": "تذكار من هالليلة",
      "en": "A Little Keepsake From Tonight"
    },
    "text": {
      "ar": "اختاروا شي بسيط يذكركم بهالليلة، حتى لو كان عبارة ما يعرف معناها غيركم.",
      "en": "Choose a little reminder of tonight, even if it's just a phrase that only you understand."
    }
  },
  "story-r12-t5-v2": {
    "title": {
      "ar": "بعد سنة",
      "en": "A Year From Now"
    },
    "text": {
      "ar": "لو تذكرتوا هالليلة بعد سنة، وش التفصيل اللي يتمنى كل واحد منكم ما ينساه؟",
      "en": "When you think back on tonight a year from now, what little detail would you each hope to remember?"
    }
  },
  "story-r12-t5-v3": {
    "title": {
      "ar": "سالفة نكملها بعدين",
      "en": "To Be Continued"
    },
    "text": {
      "ar": "اختاروا سالفة حلوة بدأت الليلة واتفقوا متى ودكم ترجعون لها.",
      "en": "Pick a lovely conversation that started tonight and find a time to continue it."
    }
  },
  "story-r12-t6-v1": {
    "title": {
      "ar": "أمنية لباقي الليلة",
      "en": "A Wish for the Rest of Tonight"
    },
    "text": {
      "ar": "إذا ودكم، كل واحد يشارك أمنية رومانسية لباقي الليلة، واسمعوا بعض قبل ما تقررون وش يناسبكم.",
      "en": "If you'd like, share one romantic wish for the rest of tonight. Hear each other before deciding what works for both."
    }
  },
  "story-r12-t6-v2": {
    "title": {
      "ar": "وش يونسك معي؟",
      "en": "What Would Make You Happy Right Now?"
    },
    "text": {
      "ar": "اسألوا بعض: «وش الشي اللي بيخليك تستانس معي الحين؟» وتقبلوا الإجابة مثل ما هي.",
      "en": "Ask each other, “What would you enjoy doing with me right now?” Accept each other's answers as they are."
    }
  },
  "story-r12-t6-v3": {
    "title": {
      "ar": "دعوة من القلب",
      "en": "An Open Invitation"
    },
    "text": {
      "ar": "كل واحد يقدم لشريكه دعوة لشي لطيف، ويخليه يقبلها أو يغيرها أو يعتذر عنها براحته.",
      "en": "Offer your partner a sweet invitation and let them accept, suggest a change, or decline without pressure."
    }
  },
  "story-r12-t7-v1": {
    "title": {
      "ar": "غزل كأنه أول مرة",
      "en": "Flirt Like It's Our First Date"
    },
    "text": {
      "ar": "قولوا لبعض كلمة غزل كأنكم في أول موعد، وبأسلوب يشبهكم اليوم.",
      "en": "Flirt with each other as if it were your first date, using words that feel natural to you today."
    }
  },
  "story-r12-t7-v2": {
    "title": {
      "ar": "للحين أتحمس لك",
      "en": "Still Excited to See You"
    },
    "text": {
      "ar": "كل واحد يذكر شي للحين يخليه يتحمس يقضي وقت مع شريكه، حتى بعد ما صار جزء من يومه.",
      "en": "Share something that still makes you excited to spend time with your partner, even after becoming part of each other's daily lives."
    }
  },
  "story-r12-t7-v3": {
    "title": {
      "ar": "قبلة إذا ودنا",
      "en": "A Kiss, If We Both Want One"
    },
    "text": {
      "ar": "إذا ودكم الاثنين، اعرضوا على بعض قبلة حلوة أو اكتفوا بابتسامة وكلمة حب.",
      "en": "If you'd both like to, offer each other a kiss, or simply exchange a smile and some loving words."
    }
  },
  "story-r12-t8-v1": {
    "title": {
      "ar": "حبنا من أول سنة",
      "en": "How Our Love Has Changed"
    },
    "text": {
      "ar": "كل واحد يحكي عن شي تغير للأحسن في حبه لشريكه من أول سنة زواج للحين، إذا فيه شي على باله.",
      "en": "Share something positive about how your love has changed since your first year together, if anything comes to mind."
    }
  },
  "story-r12-t8-v2": {
    "title": {
      "ar": "عادة حب من بكرة",
      "en": "A Little Habit for Tomorrow"
    },
    "text": {
      "ar": "اختاروا عادة حب بسيطة تقدرون تبدون فيها من بكرة، إذا كانت مناسبة لكم الاثنين.",
      "en": "Choose a little affectionate habit you could start tomorrow, if it suits you both."
    }
  },
  "story-r12-t8-v3": {
    "title": {
      "ar": "شي أراعيه من اليوم",
      "en": "Something I'll Keep in Mind"
    },
    "text": {
      "ar": "كل واحد يقول شي فهمه عن شريكه الليلة وودّه يراعيه في الأيام الجاية.",
      "en": "Share something you learned about your partner tonight that you'd like to be mindful of in the coming days."
    }
  },
  "story-r12-t9-v1": {
    "title": {
      "ar": "شي اشتقنا له",
      "en": "Something We Both Miss"
    },
    "text": {
      "ar": "قولوا لبعض وش شي حلو اشتقتوا له في علاقتكم، وشوفوا إذا ودكم ترجعون له الليلة.",
      "en": "Tell each other something lovely you've missed in your relationship and see if you'd like to bring it back tonight."
    }
  },
  "story-r12-t9-v2": {
    "title": {
      "ar": "ختام يناسبنا الاثنين",
      "en": "End on Our Own Terms"
    },
    "text": {
      "ar": "كل واحد يختار وش يحتاج بعد اللعبة: راحة، سوالف أو وقت لحاله. اسمعوا بعض بدون محاولة تغيرون الإجابة.",
      "en": "Choose what you need after the game: rest, conversation, or time alone. Listen without trying to change each other's minds."
    }
  },
  "story-r12-t9-v3": {
    "title": {
      "ar": "إحساس من البدايات",
      "en": "A Feeling From Our Early Days"
    },
    "text": {
      "ar": "اختاروا لحظة من بداياتكم ودكم تتذكرون إحساسها الليلة، واحكوا وش تتذكرون منها.",
      "en": "Choose an early moment whose feeling you'd love to revisit tonight and share what you remember about it."
    }
  },
  "story-r12-t10-v1": {
    "title": {
      "ar": "نكمل السهرة؟",
      "en": "Shall We Stay Up Together?"
    },
    "text": {
      "ar": "اسألوا بعض إذا ودكم تكملون السهرة، ووش تحتاجون عشان تكون مريحة لكم الاثنين.",
      "en": "Ask if you'd like to keep spending time together and what would make it comfortable for both of you."
    }
  },
  "story-r12-t10-v2": {
    "title": {
      "ar": "سالفة بعد اللعبة",
      "en": "One More Conversation"
    },
    "text": {
      "ar": "كل واحد يقترح موضوع رومانسي وده يكمل سالفته بعد اللعبة، إذا ودكم.",
      "en": "Suggest a romantic topic you'd love to continue talking about after the game, if you're both in the mood."
    }
  },
  "story-r12-t10-v3": {
    "title": {
      "ar": "نهاية بدون استعجال",
      "en": "An Unhurried Goodnight"
    },
    "text": {
      "ar": "قولوا لبعض وش الطريقة اللي تحبون تختمون فيها الليلة على راحتكم.",
      "en": "Tell each other how you'd enjoy ending the evening without feeling rushed."
    }
  },
  "story-r12-t11-v1": {
    "title": {
      "ar": "وقت بعيد عن المسؤوليات",
      "en": "A Break From Responsibilities"
    },
    "text": {
      "ar": "إذا قدرتوا تخلون المسؤوليات على جنب شوي الليلة، وش الشي اللي ودكم تستمتعون فيه سوا؟",
      "en": "If you can put your responsibilities aside tonight, what would you enjoy doing together?"
    }
  },
  "story-r12-t11-v2": {
    "title": {
      "ar": "أهون عليك بكرة",
      "en": "Let Me Help Tomorrow"
    },
    "text": {
      "ar": "كل واحد يعرض على شريكه مساعدة بسيطة يقدر يسويها بكرة، بدون ما يوعد بشي فوق قدرته.",
      "en": "Offer your partner one small way you could help tomorrow, without promising more than you can manage."
    }
  },
  "story-r12-t11-v3": {
    "title": {
      "ar": "لفتة قبل الختام",
      "en": "One Last Gesture of Care"
    },
    "text": {
      "ar": "اختاروا نهاية هادية لليوم، واسألوا بعض إذا فيه لفتة حب تناسبكم قبلها.",
      "en": "Choose a peaceful way to end the day and ask if there's an affectionate gesture you'd both enjoy beforehand."
    }
  },
  "story-r12-t12-v1": {
    "title": {
      "ar": "وش أقدر أسوي لك؟",
      "en": "Something Just for You"
    },
    "text": {
      "ar": "كل واحد يسأل شريكه: «وش شي بسيط أقدر أسويه لك الحين ويكون على ذوقك؟».",
      "en": "Ask your partner, “What's one little thing I could do for you right now that you'd enjoy?”"
    }
  },
  "story-r12-t12-v2": {
    "title": {
      "ar": "شكر وأمنية",
      "en": "A Thank You and a Wish"
    },
    "text": {
      "ar": "كل واحد يشكر شريكه على شي من الليلة، وإذا وده يقول أمنية رومانسية. مو لازم تتحقق الحين.",
      "en": "Thank your partner for something from tonight and share a romantic wish if you'd like. It doesn't have to happen now."
    }
  },
  "story-r12-t12-v3": {
    "title": {
      "ar": "راحتك وراحتي",
      "en": "Make Room for Both of Us"
    },
    "text": {
      "ar": "كل واحد يختار شي يريحه الحين، وفكروا كيف تراعون الخيارين حتى لو كانت رغباتكم مختلفة.",
      "en": "Choose something comforting each and find a way to respect both choices, even if your preferences differ."
    }
  },
  "story-r12-t13-v1": {
    "title": {
      "ar": "أختارك اليوم",
      "en": "Why I'd Choose You Today"
    },
    "text": {
      "ar": "قولوا لبعض سبب يخليكم تقدرون اختياركم لبعض اليوم، بطريقتكم ومن غير تكلف.",
      "en": "Tell your partner one reason you appreciate choosing each other today, in your own words."
    }
  },
  "story-r12-t13-v2": {
    "title": {
      "ar": "وعد صغير نقدر عليه",
      "en": "A Promise We Can Keep"
    },
    "text": {
      "ar": "إذا ودكم، كل واحد يقدم وعد صغير لشريكه يقدر يلتزم فيه هالأسبوع.",
      "en": "If you'd like, make a small promise to your partner that you know you can keep this week."
    }
  },
  "story-r12-t13-v3": {
    "title": {
      "ar": "أمنية لسنيننا الجاية",
      "en": "A Hope for Our Future"
    },
    "text": {
      "ar": "شاركوا أمنية لكل واحد منكم لسنينكم الجاية، وإذا ودكم امسكوا يدين بعض وأنتم تتكلمون.",
      "en": "Share a hope for your coming years, and hold hands while you talk if you'd both like to."
    }
  },
  "story-r12-t14-v1": {
    "title": {
      "ar": "نحتفل بحبنا اليوم",
      "en": "Celebrate Who We Are Now"
    },
    "text": {
      "ar": "خططوا لموعد بسيط يحتفل بعلاقتكم اليوم وبالشي اللي تحبونه فيها الحين، مو بس ذكرياتكم القديمة.",
      "en": "Plan a simple date to celebrate your relationship as it is today, not only the memories you share."
    }
  },
  "story-r12-t14-v2": {
    "title": {
      "ar": "لو عندنا وقت زيادة",
      "en": "If We Had More Time Together"
    },
    "text": {
      "ar": "لو عندكم وقت زيادة للسهرة، وش الشي اللي بيختار كل واحد يضيفه لها؟",
      "en": "If you had more time together tonight, what would each of you add to the evening?"
    }
  },
  "story-r12-t14-v3": {
    "title": {
      "ar": "آخر كلمة من القلب",
      "en": "One Last Thing I Want You to Know"
    },
    "text": {
      "ar": "اختموا اللعبة بكلام من القلب: «بعد هالسنين، الليلة أبيك تعرف…» وكل واحد يكملها بطريقته.",
      "en": "Close the game with something heartfelt: “After all these years, tonight I want you to know…” Each finish in your own words."
    }
  }
};
const playable = new Set(['story','mind','timed','afterhours']);
export function localLibrary(cards) {
  const freeCounts = {};
  return cards.filter(c=>playable.has(c.game)).map(c=>{
    const {duration,...card}={...c,...patches[c.id]};
    const key=card.game==='afterhours'?'afterhours-'+card.stage:card.game;
    const limit=card.game==='story'?(card.stage===1?70:0):card.game==='mind'?50:card.game==='timed'?40:({3:10,4:20,5:10}[card.stage]??0);
    const n=freeCounts[key]??0;
    card.premium=n>=limit;
    if(!card.premium)freeCounts[key]=n+1;
    return card;
  });
}
