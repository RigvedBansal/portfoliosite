import type { CSSProperties } from 'react'

const copper = '#ff6938'
const bone = '#efe9d9'
const range = (count: number) => Array.from({ length: count }, (_, i) => i)

function Modules() {
  return (
    <>
      <g stroke="#858078" strokeWidth=".9" strokeDasharray="4 6" fill="none">
        <path d="M60 88v128m160-195v270M380 88v128M220 20 60 108l160 88 160-88-160-88M60 204l160 88 160-88-160-88z" />
      </g>
      {[2, 1, 0].map((i) => (
        <g key={i} transform={'translate(0 ' + i * 42 + ')'}>
          <g className={'plate plate-' + i} strokeLinejoin="round">
            <path
              d="M76 105v10q0 6 9 11l121 66q14 8 28 0l121-66q9-5 9-11v-10Z"
              fill={i === 1 ? '#9e310d' : '#222'}
              stroke={i === 1 ? copper : '#928c80'}
            />
            <path
              d="M85 96l121-66q14-8 28 0l121 66q18 10 0 20l-121 66q-14 8-28 0L85 116q-18-10 0-20Z"
              fill={i === 1 ? copper : '#171715'}
              stroke={i === 1 ? '#ffa47c' : bone}
              strokeWidth="1.4"
            />
            {!i && (
              <>
                <g stroke="#625e58" fill="none">
                  {range(13).map((n) => (
                    <path
                      key={n}
                      d={
                        'M' +
                        (99 + n * 10) +
                        ' ' +
                        (106 - n * 5.5) +
                        'l121 66 M' +
                        (220 + n * 10) +
                        ' ' +
                        (40 + n * 5.5) +
                        'l-121 66'
                      }
                      strokeWidth=".6"
                    />
                  ))}
                </g>
                <path
                  d="M160 97h55v27M206 135l-10 5M232 121l42-23"
                  stroke="#151512"
                  strokeWidth="17"
                  fill="none"
                />
                <path
                  d="M156 97h59v31M230 124l46-25"
                  stroke={copper}
                  strokeWidth="10"
                  fill="none"
                />
              </>
            )}
            {range(8).map((n) => (
              <path
                key={n}
                d={'M' + (109 + 5 * n) + ' ' + (131 + n * 2.73) + 'v5'}
                stroke={i === 1 ? '#431708' : '#aba497'}
                strokeWidth="2"
              />
            ))}
            <path d="M319 141l18-10" stroke={i === 1 ? '#541c09' : copper} strokeWidth="3" />
          </g>
        </g>
      ))}
    </>
  )
}

function Volatility() {
  // An abstract wave surface. No market values or performance data are encoded here.
  return (
    <>
      <g stroke="#56524d" strokeWidth=".75" fill="none">
        {range(9).map((i) => (
          <path key={i} d={'M52 ' + (54 + 24 * i) + 'H388 M' + (60 + 40 * i) + ' 35v232'} />
        ))}
      </g>
      <g strokeWidth="1.3" fill="#151514">
        {range(38).map((i) => {
          const left = 42 + i * 1.1,
            y = 181 + i * 2.08,
            high = 54 + Math.sin(i / 11) * 42,
            crest = 240 - Math.cos(i / 11) * 53
          const d =
            'M' +
            left.toFixed(1) +
            ' ' +
            y.toFixed(1) +
            'q36 -6 51 -31t36 -12Q' +
            (crest - 28).toFixed(0) +
            ' ' +
            (y + 21).toFixed(0) +
            ' ' +
            crest.toFixed(0) +
            ' ' +
            high.toFixed(0) +
            ' S295 ' +
            (y + 16).toFixed(0) +
            ' ' +
            (357 + i) +
            ' ' +
            (y - 50).toFixed(0)
          return (
            <path
              key={i}
              className="wave"
              style={{ '--line-n': i } as CSSProperties}
              stroke={i < 13 ? '#afa998' : i < 26 ? bone : copper}
              d={d}
            />
          )
        })}
      </g>
      <g className="probe" stroke={copper} fill="#151514">
        <path d="M187 33v235" strokeDasharray="3 4" />
        <circle cx="187" cy="54" r="6" strokeWidth="2" />
        <circle cx="187" cy="54" r="2" fill={copper} />
      </g>
    </>
  )
}

function Billboard() {
  return (
    <>
      <g stroke="#79756e" strokeWidth="1.1" fill="none">
        <path d="M18 255h404M114 266l234-27M72 183v80M363 128v130" strokeDasharray="4 5" />
        <path d="M185 187v73l19 5 19-4v-87M204 187v78M198 188v75" fill="#191918" />
        <path d="M159 209l26 37m38-6 44-49M85 200v14l28 7 243-49v-11M85 214l242-48m-215 55v-16" />
        <path d="M88 95l-20-9v110l20 11 262-51V40L330 30 68 86" fill="#1c1b19" stroke={bone} />
        {range(18).map((i) => (
          <path key={i} d={'M70 ' + (93 + i * 5.8) + 'l16 8'} />
        ))}
      </g>
      <g transform="matrix(1 -.2 0 1 88 95)">
        <rect width="262" height="112" fill="#141412" stroke={bone} />
        <svg x="6" y="6" width="250" height="100" viewBox="0 0 250 100">
          <path d="M0 0h250v100H0z" fill={copper} />
          <g className="billboard">
            {range(35).map((i) => (
              <ellipse
                key={i}
                cx={95 + i * 4.6}
                cy={50}
                rx="66"
                ry="80"
                fill="none"
                stroke="#291b14"
                strokeWidth="1.6"
                transform={'rotate(' + i * 3 + ' ' + (95 + i * 4.6) + ' 50)'}
              />
            ))}
          </g>
          <path d="M21 16v68m50-68v68M21 50h50" stroke="#131310" strokeWidth="14" />
          <path d="M.5 0v100" stroke="#ffa98c" />
        </svg>
      </g>
      {[122, 216, 310].map((x) => (
        <g key={x} transform={'translate(' + x + ' ' + (89 - (x - 122) * 0.2) + ')'}>
          <path d="M0 0v-9l15 6v8" stroke={bone} fill="none" />
          <path d="M4 3l22-5v6L4 9z" fill={bone} />
        </g>
      ))}
    </>
  )
}

function Parcel() {
  return (
    <g strokeLinejoin="round" strokeWidth="1.2">
      <path d="M101 94l164-50 81 43-164 51z" fill="#1d1d1b" stroke={bone} />
      <g className="flap">
        <path d="M99 88l166-50 82 43-165 51z" fill={bone} stroke={bone} />
        <path d="M174 66l82 44 25-7-83-45z" fill={copper} />
        <path d="M141 110l166-50" stroke="#292923" />
        <path d="M99 88v19l83 45v-20z" stroke={bone} fill="#95928a" />
        <path d="M182 132v20l165-51V81z" fill={bone} stroke={bone} />
        <path d="M256 110v19l25-7v-19z" fill={copper} />
      </g>
      <path d="M102 111v113l80 43V154z" fill="#242421" stroke={bone} />
      <path d="M182 154v113l162-50V104z" stroke={bone} fill="#171716" />
      <g transform="matrix(1 -.31 0 1 182 154)" fill="none" stroke={copper} strokeWidth="5.5">
        <path d="M16 80V33l25 47V33M63 34q-12 0-12 21t12 23 12-23-12-21M110 43c-4-16-25-10-24 3 1 12 25 10 24 23-1 13-22 12-25 1M121 33v47m24-47v47m-24-25h24" />
      </g>
      <g transform="matrix(1 .54 0 1 118 167)" stroke={bone}>
        {range(17).map((i) => (
          <path key={i} d={'M' + i * 2.8 + ' 5v28'} strokeWidth={i % 4 === 1 ? 2 : 0.8} />
        ))}
      </g>
    </g>
  )
}

function Plan() {
  return (
    <g transform="translate(220 151) rotate(-12)">
      <g className="page-back">
        <rect x="-74" y="-106" width="168" height="222" fill={copper} transform="rotate(16)" />
        <rect
          x="-86"
          y="-111"
          width="168"
          height="222"
          fill="#1c1c19"
          stroke={bone}
          transform="rotate(8)"
        />
      </g>
      <g className="page-cover">
        <rect x="-103" y="-113" width="168" height="222" fill={bone} />
        <path d="M-90-111v218M-77-91H49m-126 179H49" stroke="#655e53" strokeWidth=".8" />
        <g transform="translate(-15 44)" stroke="#292821" fill={copper} strokeWidth=".9">
          {range(17).map((i) => (
            <path
              key={i}
              d="M0 0Q-42-38 0-114Q42-38 0 0"
              transform={'rotate(' + (i * 6 - 48) + ')'}
            />
          ))}
        </g>
        <path d="M-15 44v26" stroke="#30291f" />
      </g>
    </g>
  )
}

const illustrations = {
  campuskit: [Modules, 'Three stacked circuit boards carrying a command prompt.'],
  'nifty-50': [Volatility, 'An abstract wireframe wave, illustrating changing volatility.'],
  hoardspace: [Billboard, 'An outdoor billboard with an orange geometric poster.'],
  nosh: [Parcel, 'Illustration of an openable NOSH shipping box.'],
  proplant: [Plan, 'A fanned-out proposal with an orange leaf on the cover.'],
} as const

export type ObjectId = keyof typeof illustrations
export function ProjectObject({ id }: { id: ObjectId }) {
  const [Drawing, description] = illustrations[id]
  return (
    <svg
      className="object-drawing"
      role="img"
      aria-label={description}
      viewBox="0 0 440 300"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Drawing />
    </svg>
  )
}
