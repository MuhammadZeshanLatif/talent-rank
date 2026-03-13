import Image from "next/image";

export default function Hero() {
  return (
    <section className="hero">
      {/* Floating decorative icons */}
      <div className="hero-floats" aria-hidden="true">
        <div className="hero-float">
          <svg
            width="36"
            height="36"
            viewBox="0 0 36 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M18 33C26.2843 33 33 26.2843 33 18C33 9.71573 26.2843 3 18 3C9.71573 3 3 9.71573 3 18C3 26.2843 9.71573 33 18 33Z"
              stroke="#90A1B9"
              stroke-width="2.33333"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M18 27C22.9706 27 27 22.9706 27 18C27 13.0294 22.9706 9 18 9C13.0294 9 9 13.0294 9 18C9 22.9706 13.0294 27 18 27Z"
              stroke="#90A1B9"
              stroke-width="2.33333"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M18 21C19.6569 21 21 19.6569 21 18C21 16.3431 19.6569 15 18 15C16.3431 15 15 16.3431 15 18C15 19.6569 16.3431 21 18 21Z"
              stroke="#90A1B9"
              stroke-width="2.33333"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
        <div className="hero-float">
          <svg
            width="38"
            height="38"
            viewBox="0 0 38 38"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9.49999 14.25H7.12499C6.07517 14.25 5.06836 13.833 4.32603 13.0906C3.58369 12.3483 3.16666 11.3415 3.16666 10.2917C3.16666 9.24186 3.58369 8.23504 4.32603 7.49271C5.06836 6.75038 6.07517 6.33334 7.12499 6.33334H9.49999"
              stroke="#90A1B9"
              stroke-width="2.33333"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M28.5 14.25H30.875C31.9248 14.25 32.9316 13.833 33.674 13.0906C34.4163 12.3483 34.8333 11.3415 34.8333 10.2917C34.8333 9.24186 34.4163 8.23504 33.674 7.49271C32.9316 6.75038 31.9248 6.33334 30.875 6.33334H28.5"
              stroke="#90A1B9"
              stroke-width="2.33333"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M6.33334 34.8333H31.6667"
              stroke="#90A1B9"
              stroke-width="2.33333"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M15.8333 23.2117V26.9167C15.8333 27.7875 15.0892 28.4683 14.2975 28.8325C12.4292 29.6875 11.0833 32.0467 11.0833 34.8333"
              stroke="#90A1B9"
              stroke-width="2.33333"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M22.1667 23.2117V26.9167C22.1667 27.7875 22.9109 28.4683 23.7025 28.8325C25.5709 29.6875 26.9167 32.0467 26.9167 34.8333"
              stroke="#90A1B9"
              stroke-width="2.33333"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M28.5 3.16666H9.5V14.25C9.5 16.7695 10.5009 19.1859 12.2825 20.9675C14.0641 22.7491 16.4804 23.75 19 23.75C21.5196 23.75 23.9359 22.7491 25.7175 20.9675C27.4991 19.1859 28.5 16.7695 28.5 14.25V3.16666Z"
              stroke="#90A1B9"
              stroke-width="2.33333"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
        <div className="hero-float">
          <svg
            width="36"
            height="36"
            viewBox="0 0 36 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M22.5 3H9C8.20435 3 7.44129 3.31607 6.87868 3.87868C6.31607 4.44129 6 5.20435 6 6V30C6 30.7956 6.31607 31.5587 6.87868 32.1213C7.44129 32.6839 8.20435 33 9 33H27C27.7956 33 28.5587 32.6839 29.1213 32.1213C29.6839 31.5587 30 30.7956 30 30V10.5L22.5 3Z"
              stroke="#90A1B9"
              stroke-width="2.33333"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M21 3V9C21 9.79565 21.3161 10.5587 21.8787 11.1213C22.4413 11.6839 23.2044 12 24 12H30"
              stroke="#90A1B9"
              stroke-width="2.33333"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M15 13.5H12"
              stroke="#90A1B9"
              stroke-width="2.33333"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M24 19.5H12"
              stroke="#90A1B9"
              stroke-width="2.33333"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M24 25.5H12"
              stroke="#90A1B9"
              stroke-width="2.33333"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
        <div className="hero-float">
          <svg
            width="34"
            height="34"
            viewBox="0 0 34 34"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M31.1667 9.91669L19.125 21.9584L12.0417 14.875L2.83334 24.0834"
              stroke="#90A1B9"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M22.6667 9.91669H31.1667V18.4167"
              stroke="#90A1B9"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
        <div className="hero-float">
          <svg
            width="36"
            height="36"
            viewBox="0 0 36 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M14.9055 23.25C14.7716 22.7309 14.501 22.2572 14.122 21.8781C13.7429 21.499 13.2691 21.2284 12.75 21.0945L3.54753 18.7215C3.39053 18.6769 3.25235 18.5824 3.15395 18.4522C3.05556 18.322 3.00232 18.1632 3.00232 18C3.00232 17.8368 3.05556 17.678 3.15395 17.5478C3.25235 17.4176 3.39053 17.3231 3.54753 17.2785L12.75 14.904C13.269 14.7702 13.7426 14.4999 14.1216 14.1211C14.5007 13.7423 14.7714 13.2688 14.9055 12.75L17.2785 3.54751C17.3226 3.38989 17.4171 3.25102 17.5475 3.1521C17.6779 3.05318 17.8371 2.99963 18.0008 2.99963C18.1645 2.99963 18.3236 3.05318 18.4541 3.1521C18.5845 3.25102 18.6789 3.38989 18.723 3.54751L21.0945 12.75C21.2284 13.2691 21.499 13.7429 21.8781 14.1219C22.2572 14.501 22.7309 14.7716 23.25 14.9055L32.4525 17.277C32.6108 17.3207 32.7503 17.415 32.8498 17.5456C32.9492 17.6762 33.0031 17.8358 33.0031 18C33.0031 18.1642 32.9492 18.3238 32.8498 18.4544C32.7503 18.585 32.6108 18.6794 32.4525 18.723L23.25 21.0945C22.7309 21.2284 22.2572 21.499 21.8781 21.8781C21.499 22.2572 21.2284 22.7309 21.0945 23.25L18.7215 32.4525C18.6774 32.6101 18.583 32.749 18.4526 32.8479C18.3221 32.9468 18.163 33.0004 17.9993 33.0004C17.8356 33.0004 17.6764 32.9468 17.546 32.8479C17.4156 32.749 17.3211 32.6101 17.277 32.4525L14.9055 23.25Z"
              stroke="#90A1B9"
              stroke-width="2.33333"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M30 4.5V10.5"
              stroke="#90A1B9"
              stroke-width="2.33333"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M33 7.5H27"
              stroke="#90A1B9"
              stroke-width="2.33333"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M6 25.5V28.5"
              stroke="#90A1B9"
              stroke-width="2.33333"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M7.5 27H4.5"
              stroke="#90A1B9"
              stroke-width="2.33333"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
        <div className="hero-float">
          <svg
            width="44"
            height="44"
            viewBox="0 0 44 44"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M22 9.16666C22.0021 8.43338 21.8576 7.70707 21.575 7.03046C21.2924 6.35384 20.8773 5.74057 20.3541 5.22672C19.831 4.71288 19.2104 4.30882 18.5288 4.03833C17.8473 3.76784 17.1185 3.63637 16.3854 3.65165C15.6523 3.66693 14.9296 3.82865 14.2599 4.12731C13.5902 4.42597 12.987 4.85553 12.4857 5.39073C11.9845 5.92593 11.5953 6.55596 11.3411 7.24377C11.0869 7.93158 10.9728 8.66327 11.0055 9.39582C9.92784 9.67291 8.92739 10.1916 8.0799 10.9126C7.2324 11.6335 6.56008 12.5379 6.11385 13.5572C5.66763 14.5765 5.4592 15.684 5.50435 16.7957C5.54951 17.9075 5.84706 18.9944 6.37447 19.9742C5.44714 20.7275 4.71792 21.6961 4.25026 22.7955C3.7826 23.895 3.59066 25.0921 3.69114 26.2826C3.79162 27.4732 4.18147 28.6212 4.82678 29.6267C5.4721 30.6322 6.35332 31.4649 7.39381 32.0522C7.26532 33.0463 7.342 34.0561 7.6191 35.0195C7.8962 35.9828 8.36785 36.879 9.00491 37.6529C9.64197 38.4268 10.4309 39.0619 11.323 39.5189C12.2152 39.9759 13.1915 40.2452 14.1918 40.3101C15.192 40.375 16.195 40.2342 17.1387 39.8963C18.0824 39.5584 18.9468 39.0306 19.6785 38.3456C20.4103 37.6605 20.9938 36.8327 21.3931 35.9133C21.7924 34.9939 21.9989 34.0024 22 33V9.16666Z"
              stroke="#90A1B9"
              stroke-width="2.33333"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M22 9.16666C21.9979 8.43338 22.1424 7.70707 22.425 7.03046C22.7076 6.35384 23.1227 5.74057 23.6459 5.22672C24.169 4.71288 24.7896 4.30882 25.4712 4.03833C26.1527 3.76784 26.8815 3.63637 27.6146 3.65165C28.3477 3.66693 29.0704 3.82865 29.7401 4.12731C30.4098 4.42597 31.013 4.85553 31.5143 5.39073C32.0155 5.92593 32.4047 6.55596 32.6589 7.24377C32.9131 7.93158 33.0272 8.66327 32.9945 9.39582C34.0722 9.67291 35.0726 10.1916 35.9201 10.9126C36.7676 11.6335 37.4399 12.5379 37.8861 13.5572C38.3324 14.5765 38.5408 15.684 38.4956 16.7957C38.4505 17.9075 38.1529 18.9944 37.6255 19.9742C38.5529 20.7275 39.2821 21.6961 39.7497 22.7955C40.2174 23.895 40.4093 25.0921 40.3089 26.2826C40.2084 27.4732 39.8185 28.6212 39.1732 29.6267C38.5279 30.6322 37.6467 31.4649 36.6062 32.0522C36.7347 33.0463 36.658 34.0561 36.3809 35.0195C36.1038 35.9828 35.6321 36.879 34.9951 37.6529C34.358 38.4268 33.5691 39.0619 32.677 39.5189C31.7848 39.9759 30.8085 40.2452 29.8082 40.3101C28.808 40.375 27.805 40.2342 26.8613 39.8963C25.9176 39.5584 25.0532 39.0306 24.3215 38.3456C23.5897 37.6605 23.0062 36.8327 22.6069 35.9133C22.2076 34.9939 22.0011 34.0024 22 33V9.16666Z"
              stroke="#90A1B9"
              stroke-width="2.33333"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M27.5 23.8333C25.9608 23.2919 24.6168 22.3062 23.6378 21.0008C22.6588 19.6955 22.0888 18.1292 22 16.5C21.9112 18.1292 21.3412 19.6955 20.3622 21.0008C19.3832 22.3062 18.0392 23.2919 16.5 23.8333"
              stroke="#90A1B9"
              stroke-width="2.33333"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M32.2649 11.9167C32.7086 11.1477 32.9596 10.2828 32.9964 9.39584"
              stroke="#90A1B9"
              stroke-width="2.33333"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M11.0055 9.39584C11.0417 10.2827 11.2921 11.1476 11.7352 11.9167"
              stroke="#90A1B9"
              stroke-width="2.33333"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M6.37451 19.976C6.7099 19.7028 7.0688 19.4599 7.44701 19.25"
              stroke="#90A1B9"
              stroke-width="2.33333"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M36.553 19.25C36.9312 19.4599 37.2901 19.7028 37.6255 19.976"
              stroke="#90A1B9"
              stroke-width="2.33333"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M11 33C9.73649 33.0006 8.49429 32.6747 7.3938 32.054"
              stroke="#90A1B9"
              stroke-width="2.33333"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M36.6062 32.054C35.5057 32.6747 34.2635 33.0006 33 33"
              stroke="#90A1B9"
              stroke-width="2.33333"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
        <div className="hero-float">
          <svg
            width="36"
            height="36"
            viewBox="0 0 36 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4.5 4.5V28.5C4.5 29.2956 4.81607 30.0587 5.37868 30.6213C5.94129 31.1839 6.70435 31.5 7.5 31.5H31.5"
              stroke="#90A1B9"
              stroke-width="2.33333"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M27 25.5V13.5"
              stroke="#90A1B9"
              stroke-width="2.33333"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M19.5 25.5V7.5"
              stroke="#90A1B9"
              stroke-width="2.33333"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M12 25.5V21"
              stroke="#90A1B9"
              stroke-width="2.33333"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
        <div className="hero-float">
          <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M20 18.6667C20.2667 17.3334 20.9333 16.4 22 15.3334C23.3333 14.1334 24 12.4 24 10.6667C24 8.54496 23.1571 6.51012 21.6569 5.00983C20.1566 3.50954 18.1217 2.66669 16 2.66669C13.8783 2.66669 11.8434 3.50954 10.3431 5.00983C8.84286 6.51012 8 8.54496 8 10.6667C8 12 8.26667 13.6 10 15.3334C10.9333 16.2667 11.7333 17.3334 12 18.6667"
              stroke="#90A1B9"
              stroke-width="2.66667"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M12 24H20"
              stroke="#90A1B9"
              stroke-width="2.66667"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M13.3334 29.3333H18.6667"
              stroke="#90A1B9"
              stroke-width="2.66667"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
      </div>

      <div className="hero-inner">
        {/* Badge - dark pill with white lightning bolt */}
        <div className="hero-badge">
          <img
            src="/Zap.svg"
            alt=""
            width={14}
            height={14}
            className="hero-badge-icon"
          />
          Professional Talent Assessment Platform
        </div>

        {/* Headline */}
        <h1>
          Discover Your
          <span className="purple-line">True Potential</span>
        </h1>

        {/* Sub */}
        <p className="hero-sub">
          Take the TalentRank assessment to get your personality type, axis
          strengths, cognitive estimate, and a personalized report — in under 15
          minutes.
        </p>

        {/* CTAs */}
        <div className="hero-btns">
          <a href="#" className="btn-primary">
            Start Assessment
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
          <a href="#" className="btn-outline">
            View Sample Report
          </a>
        </div>

        {/* Trust badges - green checkmarks, dark grey text */}
        <div className="hero-trust">
          <div className="hero-trust-item">
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clip-path="url(#clip0_1_497)">
                <path
                  d="M18.1675 8.33332C18.5481 10.2011 18.2769 12.1428 17.3991 13.8348C16.5213 15.5268 15.0899 16.8667 13.3438 17.6311C11.5976 18.3955 9.64221 18.5381 7.8036 18.0353C5.965 17.5325 4.35435 16.4145 3.24025 14.8678C2.12616 13.3212 1.57596 11.4394 1.68141 9.53615C1.78686 7.63294 2.54159 5.8234 3.81973 4.4093C5.09787 2.9952 6.82217 2.06202 8.70508 1.76537C10.588 1.46872 12.5157 1.82654 14.1667 2.77916"
                  stroke="#0F172B"
                  stroke-width="1.66667"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M7.5 9.16665L10 11.6666L18.3333 3.33331"
                  stroke="#0F172B"
                  stroke-width="1.66667"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </g>
              <defs>
                <clipPath id="clip0_1_497">
                  <rect width="20" height="20" fill="white" />
                </clipPath>
              </defs>
            </svg>
            15 minutes
          </div>
          <div className="hero-trust-item">
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clip-path="url(#clip0_1_497)">
                <path
                  d="M18.1675 8.33332C18.5481 10.2011 18.2769 12.1428 17.3991 13.8348C16.5213 15.5268 15.0899 16.8667 13.3438 17.6311C11.5976 18.3955 9.64221 18.5381 7.8036 18.0353C5.965 17.5325 4.35435 16.4145 3.24025 14.8678C2.12616 13.3212 1.57596 11.4394 1.68141 9.53615C1.78686 7.63294 2.54159 5.8234 3.81973 4.4093C5.09787 2.9952 6.82217 2.06202 8.70508 1.76537C10.588 1.46872 12.5157 1.82654 14.1667 2.77916"
                  stroke="#0F172B"
                  stroke-width="1.66667"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M7.5 9.16665L10 11.6666L18.3333 3.33331"
                  stroke="#0F172B"
                  stroke-width="1.66667"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </g>
              <defs>
                <clipPath id="clip0_1_497">
                  <rect width="20" height="20" fill="white" />
                </clipPath>
              </defs>
            </svg>
            Instant results
          </div>
          <div className="hero-trust-item">
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clip-path="url(#clip0_1_497)">
                <path
                  d="M18.1675 8.33332C18.5481 10.2011 18.2769 12.1428 17.3991 13.8348C16.5213 15.5268 15.0899 16.8667 13.3438 17.6311C11.5976 18.3955 9.64221 18.5381 7.8036 18.0353C5.965 17.5325 4.35435 16.4145 3.24025 14.8678C2.12616 13.3212 1.57596 11.4394 1.68141 9.53615C1.78686 7.63294 2.54159 5.8234 3.81973 4.4093C5.09787 2.9952 6.82217 2.06202 8.70508 1.76537C10.588 1.46872 12.5157 1.82654 14.1667 2.77916"
                  stroke="#0F172B"
                  stroke-width="1.66667"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M7.5 9.16665L10 11.6666L18.3333 3.33331"
                  stroke="#0F172B"
                  stroke-width="1.66667"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </g>
              <defs>
                <clipPath id="clip0_1_497">
                  <rect width="20" height="20" fill="white" />
                </clipPath>
              </defs>
            </svg>
            500K+ completed
          </div>
        </div>
      </div>
    </section>
  );
}
