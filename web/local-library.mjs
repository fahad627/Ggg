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
    }
  },
  "mind-025": {
    "title": {
      "ar": "لحظة عفوية",
      "en": "Something Spontaneous"
    },
    "text": {
      "ar": "لو ودنا نسوي شيء عفوي سوا، وش غالبًا أختار؟",
      "en": "If we felt like doing something spontaneous together, what would I pick?"
    }
  },
  "mind-048": {
    "text": {
      "ar": "لو أخذنا استراحة سوا، وش بتختار؟",
      "en": "If we took a break together, what would you choose?"
    }
  },
  "afterhours-003": {
    "title": {
      "ar": "هدوء بيننا",
      "en": "A Quiet Moment"
    },
    "text": {
      "ar": "إذا ودكم، اجلسوا بهدوء بدون كلام أو أي مهمة. بعدها قولوا إذا تبغون تكملون أو تختمون السهرة.",
      "en": "If you'd both like to, sit quietly with nothing to do. Then share whether you'd rather continue or end the evening."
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
