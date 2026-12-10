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
