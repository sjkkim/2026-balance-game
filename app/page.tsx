"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Sparkles } from "lucide-react"

type PersonalityType = "stable" | "challenge" | "realistic" | "free"

type Question = {
  id: number
  question: string
  optionA: {
    text: string
    type: PersonalityType
  }
  optionB: {
    text: string
    type: PersonalityType
  }
}

type Answer = {
  questionId: number
  question: string
  selected: "A" | "B"
  option: string
  type: PersonalityType
}

type PersonalityResult = {
  emoji: string
  name: string
  catchphrase: string
  description: string
  yearPreview: string
  advice: string
}

const questions: Question[] = [
  {
    id: 1,
    question: "2026년에 더 간절한 것은?",
    optionA: {
      text: "연봉 인상 💰",
      type: "challenge",
    },
    optionB: {
      text: "워라밸 🛌",
      type: "stable",
    },
  },
  {
    id: 2,
    question: "새해 첫 출근(등교) 날 기분은?",
    optionA: {
      text: "의욕 풀충전 🔥",
      type: "challenge",
    },
    optionB: {
      text: "그냥 하루 버티기 😇",
      type: "free",
    },
  },
  {
    id: 3,
    question: "점심 메뉴를 고를 때 나는?",
    optionA: {
      text: "새로운 맛 도전 🍜",
      type: "free",
    },
    optionB: {
      text: "늘 먹던 게 최고 🏪",
      type: "realistic",
    },
  },
  {
    id: 4,
    question: "약속이나 일정은 언제가 좋아?",
    optionA: {
      text: "빨리 끝내는 게 좋아 🌅",
      type: "realistic",
    },
    optionB: {
      text: "여유 있게 하는 게 좋아 🌙",
      type: "free",
    },
  },
  {
    id: 5,
    question: "누군가 내 부탁을 도와줄 때 나는?",
    optionA: {
      text: "꼼꼼하게 확인하는 편 🔍",
      type: "stable",
    },
    optionB: {
      text: "믿고 바로 OK 👍",
      type: "free",
    },
  },
  {
    id: 6,
    question: "문제가 생겼을 때 내 반응은?",
    optionA: {
      text: "지금 바로 해결한다 🚨",
      type: "challenge",
    },
    optionB: {
      text: "일단 정리부터 한다 📝",
      type: "stable",
    },
  },
  {
    id: 7,
    question: "하루가 끝난 후 나를 살리는 건?",
    optionA: {
      text: "운동이나 취미 🏃",
      type: "challenge",
    },
    optionB: {
      text: "아무 생각 없이 쉬기 📺",
      type: "stable",
    },
  },
  {
    id: 8,
    question: "새로운 걸 배울 때 나는?",
    optionA: {
      text: "설명부터 차근차근 📚",
      type: "realistic",
    },
    optionB: {
      text: "일단 해보면서 익힌다 💡",
      type: "challenge",
    },
  },
  {
    id: 9,
    question: "2026년 휴가 스타일은?",
    optionA: {
      text: "멀리 떠나서 리프레시 ✈️",
      type: "challenge",
    },
    optionB: {
      text: "집에서 완전 휴식 😴",
      type: "stable",
    },
  },
  {
    id: 10,
    question: "올해 가장 챙기고 싶은 것은?",
    optionA: {
      text: "내 성장과 성과 📈",
      type: "realistic",
    },
    optionB: {
      text: "마음의 평온 🧘",
      type: "free",
    },
  },
];


const personalityResults: Record<PersonalityType, PersonalityResult> = {
  stable: {
    emoji: "🐢",
    name: "안정형",
    catchphrase: "2026년 목표: 아무 일도 일어나지 않기",
    description:
      "당신은 무리하지 않는 선택을 잘하는 타입이에요. 갑작스러운 변화보다는 익숙하고 편안한 흐름을 선호하고, 괜히 스스로를 힘들게 하지 않죠. 주변에서는 ‘차분하다’는 말을 자주 듣는 편일지도 몰라요.",
    yearPreview:
      "2026년의 당신은 큰 굴곡 없이 안정적으로 흘러가는 한 해를 보낼 가능성이 커요. 하루하루를 잘 버텨내고, 나만의 리듬을 지키는 게 가장 중요한 포인트입니다. 눈에 띄진 않아도, 결국 제일 오래 가는 타입이에요.",
    advice:
      "지금처럼만 해도 충분히 잘하고 있어요. 2026년엔 스스로를 조금 더 믿어줘도 좋아요.",
  },

  challenge: {
    emoji: "🚀",
    name: "도전형",
    catchphrase: "2026년은 일단 질러보는 해",
    description:
      "당신은 생각보다 행동이 먼저 나가는 타입이에요. 새로운 기회나 재미있는 일이 보이면 망설이기보다 한 번 부딪혀보는 편이죠. 주변에서 보기엔 가끔 무모해 보여도, 그 에너지가 당신의 가장 큰 무기예요.",
    yearPreview:
      "2026년의 당신은 가만히 있지 못하고 계속 움직일 확률이 높아요. 새로운 계획, 새로운 도전, 새로운 사람들까지. 정신없을 수는 있지만, 지나고 보면 가장 기억에 남는 해가 될지도 몰라요.",
    advice:
      "속도가 빠른 만큼, 가끔은 숨 고르는 것도 잊지 마세요. 그래도 2026년엔 당신 차례입니다.",
  },

  realistic: {
    emoji: "🐱",
    name: "현실형",
    catchphrase: "2026년에도 제일 믿을 건 나 자신",
    description:
      "당신은 감정보다는 현실을 먼저 보는 타입이에요. 뜬구름 잡는 이야기보다는 ‘그래서 이게 나한테 뭐가 좋지?’를 자연스럽게 따집니다. 효율과 실속을 중시하는, 은근히 믿음직한 사람입니다.",
    yearPreview:
      "2026년의 당신은 크게 흔들리지 않고 자기 페이스를 잘 지킬 거예요. 불필요한 일은 줄이고, 꼭 필요한 것에만 에너지를 쓰면서 결과를 만들어낼 가능성이 큽니다. 조용히 잘 풀리는 해가 될 수도 있어요.",
    advice:
      "가끔은 계산 없이 움직여도 괜찮아요. 2026년엔 작은 모험 하나쯤 허락해보세요.",
  },

  free: {
    emoji: "🦊",
    name: "자유형",
    catchphrase: "2026년은 기분 좋은 쪽으로",
    description:
      "당신은 컨디션과 기분을 굉장히 중요하게 여기는 타입이에요. 하기 싫은 건 억지로 하지 않고, 즐거운 쪽으로 방향을 틀 줄 압니다. 눈치 없어 보일 때도 있지만, 사실 자기 자신을 잘 아는 사람이에요.",
    yearPreview:
      "2026년의 당신은 비교적 가볍고 유연하게 흘러갈 가능성이 커요. 계획대로 안 풀려도 크게 스트레스 받지 않고, 상황에 맞게 잘 조정해 나갈 거예요. 생각보다 만족도가 높은 한 해가 될지도 몰라요.",
    advice:
      "기분을 잘 챙기는 것도 능력입니다. 2026년엔 나한테 조금 더 관대해지세요.",
  },
};


export default function NewYearBalanceGame() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Answer[]>([])
  const [isComplete, setIsComplete] = useState(false)

  const currentQuestion = questions[currentQuestionIndex]
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100

  const calculateResult = (): PersonalityType => {
    const scores: Record<PersonalityType, number> = {
      stable: 0,
      challenge: 0,
      realistic: 0,
      free: 0,
    }

    answers.forEach((answer) => {
      scores[answer.type]++
    })

    let maxScore = 0
    let resultType: PersonalityType = "stable"

    Object.entries(scores).forEach(([type, score]) => {
      if (score > maxScore) {
        maxScore = score
        resultType = type as PersonalityType
      }
    })

    return resultType
  }

  const handleChoice = (choice: "A" | "B") => {
    const selectedOption = choice === "A" ? currentQuestion.optionA : currentQuestion.optionB

    const newAnswer: Answer = {
      questionId: currentQuestion.id,
      question: currentQuestion.question,
      selected: choice,
      option: selectedOption.text,
      type: selectedOption.type,
    }

    const updatedAnswers = [...answers, newAnswer]
    setAnswers(updatedAnswers)

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    } else {
      setIsComplete(true)
    }
  }

  const handleRestart = () => {
    setCurrentQuestionIndex(0)
    setAnswers([])
    setIsComplete(false)
  }

  const result = isComplete ? personalityResults[calculateResult()] : null

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative sparkles */}
      <div className="absolute inset-0 pointer-events-none">
        <Sparkles className="absolute top-10 left-10 text-primary sparkle" size={24} style={{ animationDelay: "0s" }} />
        <Sparkles
          className="absolute top-20 right-20 text-primary sparkle"
          size={20}
          style={{ animationDelay: "0.5s" }}
        />
        <Sparkles
          className="absolute bottom-32 left-1/4 text-primary sparkle"
          size={28}
          style={{ animationDelay: "1s" }}
        />
        <Sparkles
          className="absolute bottom-20 right-1/3 text-primary sparkle"
          size={22}
          style={{ animationDelay: "1.5s" }}
        />
        <Sparkles
          className="absolute top-1/2 right-10 text-primary sparkle"
          size={26}
          style={{ animationDelay: "2s" }}
        />
      </div>

      <Card className="w-full max-w-2xl p-8 md:p-12 relative z-10 border-2">
        {!isComplete ? (
          <div className="space-y-8">
            {/* Header */}
            <div className="text-center space-y-3">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Sparkles className="text-primary" size={32} />
                <h1 className="text-4xl md:text-5xl font-bold text-primary">2026</h1>
                <Sparkles className="text-primary" size={32} />
              </div>
              <h2 className="text-2xl md:text-3xl font-semibold text-balance">신년 밸런스 게임</h2>
              <p className="text-muted-foreground text-pretty">새해를 맞아 가볍게 즐기는 밸런스 게임</p>
            </div>

            {/* Progress bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>
                  질문 {currentQuestionIndex + 1} / {questions.length}
                </span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-500 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Question */}
            <div className="text-center py-6">
              <h3 className="text-xl md:text-2xl font-medium text-balance leading-relaxed">
                {currentQuestion.question}
              </h3>
            </div>

            {/* Options */}
            <div className="grid md:grid-cols-2 gap-4">
              <Button
                onClick={() => handleChoice("A")}
                size="lg"
                className="h-auto py-8 text-lg font-medium hover:scale-105 transition-transform"
              >
                <div className="space-y-2">
                  <div className="text-sm opacity-70">선택 A</div>
                  <div className="text-pretty">{currentQuestion.optionA.text}</div>
                </div>
              </Button>
              <Button
                onClick={() => handleChoice("B")}
                size="lg"
                variant="outline"
                className="h-auto py-8 text-lg font-medium hover:scale-105 transition-transform border-2"
              >
                <div className="space-y-2">
                  <div className="text-sm opacity-70">선택 B</div>
                  <div className="text-pretty">{currentQuestion.optionB.text}</div>
                </div>
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Result Header */}
            <div className="text-center space-y-4">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Sparkles className="text-primary" size={28} />
                <h2 className="text-2xl md:text-3xl font-bold text-primary">2026 신년 성향 테스트</h2>
                <Sparkles className="text-primary" size={28} />
              </div>
              <p className="text-muted-foreground">당신의 2026년 성향은...</p>
            </div>

            {/* Personality Result */}
            {result && (
              <div className="space-y-6">
                {/* Main result card */}
                <div className="text-center p-8 bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl border-2 border-primary/20 space-y-4">
                  <div className="text-7xl mb-2">{result.emoji}</div>
                  <h3 className="text-3xl md:text-4xl font-bold">{result.name}</h3>
                  <p className="text-xl md:text-2xl font-medium text-primary text-balance italic">
                    "{result.catchphrase}"
                  </p>
                </div>

                {/* Description */}
                <div className="space-y-4">
                  <div className="p-6 bg-secondary/50 rounded-xl space-y-3">
                    <h4 className="text-lg font-semibold flex items-center gap-2">
                      <span className="text-2xl">{result.emoji}</span>
                      <span>성향 분석</span>
                    </h4>
                    <p className="text-foreground/90 leading-relaxed text-pretty">{result.description}</p>
                  </div>

                  <div className="p-6 bg-secondary/50 rounded-xl space-y-3">
                    <h4 className="text-lg font-semibold flex items-center gap-2">
                      <Sparkles className="text-primary" size={20} />
                      <span>2026년 당신의 모습</span>
                    </h4>
                    <p className="text-foreground/90 leading-relaxed text-pretty">{result.yearPreview}</p>
                  </div>

                  <div className="p-6 bg-primary/10 rounded-xl border-2 border-primary/30">
                    <p className="text-center text-lg font-medium text-balance leading-relaxed">{result.advice}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Restart Button */}
            <div className="flex justify-center pt-4">
              <Button onClick={handleRestart} size="lg" className="px-8 text-lg">
                <Sparkles className="mr-2" size={20} />
                다시 하기
              </Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  )
}
