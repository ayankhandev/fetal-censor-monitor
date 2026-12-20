export interface DashboardOverviewProps {
  /** Figma property “Text”. */
  text?: string
  /** Figma property “Text 2”. */
  text2?: string
  /** The rows of “Group”: . */
  items: {  }[]
  /** The rows of “Rolling number”: text (text). */
  rollingNumber: { text: string }[]
  /** The rows of “Rolling number”: text (text). */
  rollingNumber2: { text: string }[]
  /** The rows of “Rolling number”: phone (phone). */
  rollingNumber3: { phone: string }[]
  /** The rows of “Rolling number”: text (text). */
  rollingNumber4: { text: string }[]
  /** The number labels of “Left Text”. */
  leftText: string[]
  /** The date labels of “Bottom Text”. */
  bottomText: string[]
  /** Figma property “Text 3”. */
  text3?: string
  /** Figma property “Text 4”. */
  text4?: string
  /** Figma property “Text 5”. */
  text5?: string
  /** Figma property “Text 6”. */
  text6?: string
  /** The number labels of “Left Text”. */
  leftText2: string[]
  /** The labels of “Bottom Text”. */
  bottomText2: string[]
  /** The rows of “Card”: tag (text), change (percent). */
  card: { tag: string; change: string }[]
  /** The number labels of “Left Text”. */
  leftText3: string[]
  /** The rows of “Vertical Bar”: value (number). */
  verticalBar: { value: string }[]
  /** The date labels of “Bottom Text”. */
  bottomText3: string[]
}

/**
 * Drafted by Caliper from the Figma frame “Dashboard Overview” (version 2433668945412573783).
 * https://www.figma.com/design/fAy1u5W1biKyIacWI7Uj02/?node-id=549-8646
 * A starting point: check it against the design and finish it before it ships.
 */
export function DashboardOverview({ text = "ByeWind", text2 = "Just now", items, rollingNumber, rollingNumber2, rollingNumber3, rollingNumber4, leftText, bottomText, text3 = "Instagram", text4 = "Pinterest", text5 = "Facebook", text6 = "Twitter", leftText2, bottomText2, card, leftText3, verticalBar, bottomText3 }: DashboardOverviewProps) {
  return (
    <div className="w-[1440px] h-[1024px] box-border relative bg-[#ffffff] rounded-[24px] overflow-hidden">
      <div className="absolute left-[0px] top-[0px] w-[212px] h-[1024px] flex flex-col gap-[8px] p-[16px] items-center shadow-[inset_0_0_0_1px_rgba(0,_0,_0,_0.1)] overflow-hidden">
        <div className="self-stretch flex flex-col gap-[4px] pt-[0px] pr-[0px] pb-[12px] pl-[0px] overflow-hidden">
          <div className="self-stretch flex flex-wrap gap-[8px] p-[8px] items-center rounded-[8px] overflow-hidden">
            <div className="flex justify-center items-center overflow-hidden">
              <div className="w-[24px] h-[24px] relative bg-[rgba(0,_0,_0,_0.04)] rounded-[80px] overflow-hidden">
                <div className="absolute left-[0px] top-[0px] w-[24px] h-[24px] flex flex-col p-[4px]" aria-hidden="true" data-figma="Frame" />
              </div>
            </div>
            <div className="flex flex-col justify-center rounded-[12px] overflow-hidden">
              <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[#000000]">{text}</p>
            </div>
          </div>
          <div className="self-stretch flex flex-col py-[2px] px-[0px] opacity-[0] overflow-hidden">
            <svg className="self-stretch h-[0px] block overflow-visible" aria-hidden="true" data-figma="Line" viewBox="0 0 180 0.01" preserveAspectRatio="none" fill="none">
              <path d="M0.5 -1C0.223858 -1 0 -0.776142 0 -0.5C0 -0.223858 0.223858 0 0.5 0L0.5 -0.5L0.5 -1ZM179.5 0C179.776 0 180 -0.223858 180 -0.5C180 -0.776142 179.776 -1 179.5 -1L179.5 -0.5L179.5 0ZM0.5 -0.5L0.5 0L179.5 0L179.5 -0.5L179.5 -1L0.5 -1L0.5 -0.5Z" fill="#000000" />
            </svg>
          </div>
          <div className="self-stretch flex flex-wrap gap-[8px] items-center rounded-[8px] overflow-hidden">
            <button type="button" className="flex gap-[4px] py-[4px] px-[12px] justify-center items-center rounded-[12px] overflow-hidden">
              <div className="flex flex-col justify-center rounded-[12px] overflow-hidden">
                <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-center text-[rgba(0,_0,_0,_0.4)]">{text}</p>
              </div>
            </button>
            <button type="button" className="flex gap-[4px] py-[4px] px-[12px] justify-center items-center rounded-[12px] overflow-hidden">
              <div className="flex flex-col justify-center rounded-[12px] overflow-hidden">
                <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-center text-[rgba(0,_0,_0,_0.2)]">{text}</p>
              </div>
            </button>
          </div>
          <div className="self-stretch flex flex-wrap gap-[4px] p-[8px] items-center rounded-[12px] overflow-hidden">
            <div className="flex justify-center items-center overflow-hidden">
              <div className="w-[16px] h-[16px] relative overflow-hidden">
                <svg className="absolute left-[5px] top-[5px] w-[6px] h-[6px] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 6 6" preserveAspectRatio="none" fill="none">
                  <path d="M6 3C6 4.65685 4.65685 6 3 6C1.34315 6 0 4.65685 0 3C0 1.34315 1.34315 0 3 0C4.65685 0 6 1.34315 6 3Z" fill="#000000" fillOpacity="0.2" />
                </svg>
              </div>
            </div>
            <div className="flex flex-col justify-center rounded-[12px] overflow-hidden">
              <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[#000000]">{text}</p>
            </div>
          </div>
          <div className="self-stretch flex flex-wrap gap-[4px] p-[8px] items-center rounded-[12px] overflow-hidden">
            <div className="flex justify-center items-center overflow-hidden">
              <div className="w-[16px] h-[16px] relative overflow-hidden">
                <svg className="absolute left-[5px] top-[5px] w-[6px] h-[6px] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 6 6" preserveAspectRatio="none" fill="none">
                  <path d="M6 3C6 4.65685 4.65685 6 3 6C1.34315 6 0 4.65685 0 3C0 1.34315 1.34315 0 3 0C4.65685 0 6 1.34315 6 3Z" fill="#000000" fillOpacity="0.2" />
                </svg>
              </div>
            </div>
            <div className="flex flex-col justify-center rounded-[12px] overflow-hidden">
              <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[#000000]">{text}</p>
            </div>
          </div>
        </div>
        <div className="self-stretch flex flex-col gap-[4px] pt-[0px] pr-[0px] pb-[12px] pl-[0px] overflow-hidden">
          <div className="self-stretch flex flex-col py-[4px] px-[12px] justify-center rounded-[12px] overflow-hidden">
            <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[rgba(0,_0,_0,_0.4)]">{text}</p>
          </div>
          <div className="self-stretch flex flex-wrap gap-[4px] p-[8px] items-center bg-[rgba(0,_0,_0,_0.04)] rounded-[12px] overflow-hidden">
            <div className="flex justify-center items-center opacity-[0] overflow-hidden">
              <div className="w-[16px] h-[16px] relative overflow-hidden">
                <svg className="absolute left-[5.5px] top-[3.5px] w-[5px] h-[9px] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 5 9" preserveAspectRatio="none" fill="none">
                  <path d="M0.159675 8.85355C-0.0532249 8.65829 -0.0532249 8.34171 0.159675 8.14645L3.75 4.85355C3.9629 4.65829 3.9629 4.34171 3.75 4.14645L0.159675 0.853553C-0.0532242 0.658291 -0.0532242 0.341709 0.159675 0.146446C0.372575 -0.0488155 0.717753 -0.0488155 0.930652 0.146446L4.52098 3.43934C5.15967 4.02513 5.15968 4.97487 4.52098 5.56066L0.930651 8.85355C0.717752 9.04882 0.372574 9.04882 0.159675 8.85355Z" fillRule="evenodd" clipRule="evenodd" fill="#000000" />
                </svg>
              </div>
            </div>
            <div className="flex-1 min-w-0 flex flex-wrap gap-[8px] items-center rounded-[12px] overflow-hidden">
              <div className="flex justify-center items-center overflow-hidden">
                <div className="w-[20px] h-[20px] relative overflow-hidden">
                  <svg className="absolute left-[1.87px] top-[1.88px] w-[16.25px] h-[16.25px] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 16.25 16.25" preserveAspectRatio="none" fill="none">
                    <path d="M5.93761 7.22109C6.03265 7.16623 6.11156 7.08731 6.16642 6.99227C6.22127 6.89723 6.25014 6.78942 6.25011 6.67969L6.25011 1.05469C6.24956 0.955043 6.22518 0.856976 6.17902 0.768665C6.13286 0.680355 6.06626 0.604362 5.98476 0.547024C5.90326 0.489685 5.80924 0.452664 5.71053 0.439048C5.61181 0.425432 5.51128 0.435616 5.4173 0.46875C3.59307 1.11439 2.05896 2.38957 1.09075 4.06505C0.122549 5.74054 -0.216246 7.70645 0.135271 9.60938C0.153491 9.70778 0.195075 9.80037 0.256525 9.87936C0.317975 9.95834 0.397495 10.0214 0.488396 10.0633C0.570314 10.1016 0.659682 10.1213 0.750114 10.1211C0.859812 10.1211 0.967589 10.0923 1.06261 10.0375L5.93761 7.22109ZM5.00011 2.00156L5.00011 6.31875L1.25949 8.47734C1.25011 8.35938 1.25011 8.24063 1.25011 8.125C1.25122 6.85809 1.6019 5.61606 2.26355 4.53566C2.92519 3.45525 3.87213 2.57837 5.00011 2.00156ZM16.2501 8.125C16.2507 9.90869 15.6644 11.643 14.5815 13.0604C13.4987 14.4778 11.9795 15.4995 10.2584 15.9678C8.53724 16.4361 6.70984 16.325 5.0581 15.6517C3.40637 14.9784 2.0221 13.7803 1.11886 12.2422C1.07676 12.1711 1.04915 12.0925 1.03763 12.0107C1.02612 11.9289 1.03092 11.8457 1.05177 11.7657C1.07262 11.6858 1.1091 11.6109 1.1591 11.5451C1.2091 11.4794 1.27164 11.4242 1.34308 11.3828L7.50011 7.79922L7.50011 0.625C7.50011 0.45924 7.56596 0.300268 7.68317 0.183058C7.80038 0.065848 7.95935 2.77556e-16 8.12511 0C9.54298 0.000723448 10.936 0.372292 12.1659 1.07782C13.3957 1.78334 14.4197 2.79828 15.1361 4.02188C15.1446 4.03438 15.1525 4.04688 15.1603 4.06016C15.1681 4.07344 15.1759 4.08906 15.1829 4.10312C15.884 5.32747 16.2519 6.71416 16.2501 8.125Z" fill="#000000" />
                  </svg>
                </div>
              </div>
              <div className="flex flex-col justify-center rounded-[12px] overflow-hidden">
                <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[#000000]">{text}</p>
              </div>
            </div>
          </div>
          <div className="self-stretch flex flex-wrap gap-[4px] p-[8px] items-center rounded-[12px] overflow-hidden">
            <div className="flex justify-center items-center overflow-hidden">
              <div className="w-[16px] h-[16px] relative overflow-hidden">
                <svg className="absolute left-[5.5px] top-[3.5px] w-[5px] h-[9px] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 5 9" preserveAspectRatio="none" fill="none">
                  <path d="M0.159675 8.85355C-0.0532249 8.65829 -0.0532249 8.34171 0.159675 8.14645L3.75 4.85355C3.9629 4.65829 3.9629 4.34171 3.75 4.14645L0.159675 0.853553C-0.0532242 0.658291 -0.0532242 0.341709 0.159675 0.146446C0.372575 -0.0488155 0.717753 -0.0488155 0.930652 0.146446L4.52098 3.43934C5.15967 4.02513 5.15968 4.97487 4.52098 5.56066L0.930651 8.85355C0.717752 9.04882 0.372574 9.04882 0.159675 8.85355Z" fillRule="evenodd" clipRule="evenodd" fill="#000000" fillOpacity="0.2" />
                </svg>
              </div>
            </div>
            <div className="flex-1 min-w-0 flex flex-wrap gap-[8px] items-center rounded-[12px] overflow-hidden">
              <div className="flex justify-center items-center overflow-hidden">
                <div className="w-[20px] h-[20px] relative overflow-hidden">
                  <svg className="absolute left-[2.5px] top-[3.75px] w-[15px] h-[2.5px] opacity-[0.08] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 15 2.5" preserveAspectRatio="none" fill="none">
                    <path d="M15 0.625L15 2.5L0 2.5L0 0.625C0 0.45924 0.0658481 0.300269 0.183058 0.183058C0.300269 0.0658481 0.45924 -5.55112e-16 0.625 0L14.375 0C14.5408 0 14.6997 0.0658481 14.8169 0.183058C14.9342 0.300269 15 0.45924 15 0.625Z" fill="#000000" />
                  </svg>
                  <svg className="absolute left-[1.88px] top-[3.13px] w-[16.25px] h-[13.75px] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 16.25 13.75" preserveAspectRatio="none" fill="none">
                    <path d="M15 0L1.25 0C0.918479 5.55112e-16 0.600537 0.131696 0.366116 0.366116C0.131696 0.600537 2.77556e-16 0.918479 0 1.25L0 12.5C2.77556e-16 12.8315 0.131696 13.1495 0.366116 13.3839C0.600537 13.6183 0.918479 13.75 1.25 13.75L15 13.75C15.3315 13.75 15.6495 13.6183 15.8839 13.3839C16.1183 13.1495 16.25 12.8315 16.25 12.5L16.25 1.25C16.25 0.918479 16.1183 0.600537 15.8839 0.366116C15.6495 0.131696 15.3315 1.11022e-15 15 0ZM15 1.25L15 2.5L1.25 2.5L1.25 1.25L15 1.25ZM15 12.5L1.25 12.5L1.25 3.75L15 3.75L15 12.5ZM11.875 5.625C11.875 6.61956 11.4799 7.57339 10.7767 8.27665C10.0734 8.97991 9.11956 9.375 8.125 9.375C7.13044 9.375 6.17661 8.97991 5.47335 8.27665C4.77009 7.57339 4.375 6.61956 4.375 5.625C4.375 5.45924 4.44085 5.30027 4.55806 5.18306C4.67527 5.06585 4.83424 5 5 5C5.16576 5 5.32473 5.06585 5.44194 5.18306C5.55915 5.30027 5.625 5.45924 5.625 5.625C5.625 6.28804 5.88839 6.92393 6.35723 7.39277C6.82607 7.86161 7.46196 8.125 8.125 8.125C8.78804 8.125 9.42393 7.86161 9.89277 7.39277C10.3616 6.92393 10.625 6.28804 10.625 5.625C10.625 5.45924 10.6908 5.30027 10.8081 5.18306C10.9253 5.06585 11.0842 5 11.25 5C11.4158 5 11.5747 5.06585 11.6919 5.18306C11.8092 5.30027 11.875 5.45924 11.875 5.625Z" fill="#000000" />
                  </svg>
                </div>
              </div>
              <div className="flex flex-col justify-center rounded-[12px] overflow-hidden">
                <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[#000000]">{text}</p>
              </div>
            </div>
          </div>
          <div className="self-stretch flex flex-wrap gap-[4px] p-[8px] items-center rounded-[12px] overflow-hidden">
            <div className="flex justify-center items-center overflow-hidden">
              <div className="w-[16px] h-[16px] relative overflow-hidden">
                <svg className="absolute left-[5.5px] top-[3.5px] w-[5px] h-[9px] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 5 9" preserveAspectRatio="none" fill="none">
                  <path d="M0.159675 8.85355C-0.0532249 8.65829 -0.0532249 8.34171 0.159675 8.14645L3.75 4.85355C3.9629 4.65829 3.9629 4.34171 3.75 4.14645L0.159675 0.853553C-0.0532242 0.658291 -0.0532242 0.341709 0.159675 0.146446C0.372575 -0.0488155 0.717753 -0.0488155 0.930652 0.146446L4.52098 3.43934C5.15967 4.02513 5.15968 4.97487 4.52098 5.56066L0.930651 8.85355C0.717752 9.04882 0.372574 9.04882 0.159675 8.85355Z" fillRule="evenodd" clipRule="evenodd" fill="#000000" fillOpacity="0.2" />
                </svg>
              </div>
            </div>
            <div className="flex-1 min-w-0 flex flex-wrap gap-[8px] items-center rounded-[12px] overflow-hidden">
              <div className="flex justify-center items-center overflow-hidden">
                <div className="w-[20px] h-[20px] relative overflow-hidden">
                  <svg className="absolute left-[2.5px] top-[4.38px] w-[7.5px] h-[3.75px] opacity-[0.08] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 7.5 3.75" preserveAspectRatio="none" fill="none">
                    <path d="M7.5 1.875L5.16641 3.625C5.05822 3.70614 4.92664 3.75 4.79141 3.75L0 3.75L0 0.625C0 0.45924 0.0658481 0.300269 0.183058 0.183058C0.300269 0.0658481 0.45924 -5.55112e-16 0.625 0L4.79141 0C4.92664 0 5.05822 0.043861 5.16641 0.125L7.5 1.875Z" fill="#000000" />
                  </svg>
                  <svg className="absolute left-[1.88px] top-[3.75px] w-[16.25px] h-[13.13px] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 16.25 13.13" preserveAspectRatio="none" fill="none">
                    <path d="M15 1.875L8.33359 1.875L6.16641 0.25C5.94972 0.0883244 5.68676 0.000670577 5.41641 0L1.25 0C0.918479 5.55112e-16 0.600537 0.131696 0.366116 0.366116C0.131696 0.600537 2.77556e-16 0.918479 0 1.25L0 11.875C2.77556e-16 12.2065 0.131696 12.5245 0.366116 12.7589C0.600537 12.9933 0.918479 13.125 1.25 13.125L15 13.125C15.3315 13.125 15.6495 12.9933 15.8839 12.7589C16.1183 12.5245 16.25 12.2065 16.25 11.875L16.25 3.125C16.25 2.79348 16.1183 2.47554 15.8839 2.24112C15.6495 2.0067 15.3315 1.875 15 1.875ZM1.25 1.25L5.41641 1.25L7.08359 2.5L5.41641 3.75L1.25 3.75L1.25 1.25ZM15 11.875L1.25 11.875L1.25 5L5.41641 5C5.68676 4.99933 5.94972 4.91168 6.16641 4.75L8.33359 3.125L15 3.125L15 11.875Z" fill="#000000" />
                  </svg>
                </div>
              </div>
              <div className="flex flex-col justify-center rounded-[12px] overflow-hidden">
                <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[#000000]">{text}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="self-stretch flex flex-col gap-[4px] pt-[0px] pr-[0px] pb-[12px] pl-[0px] overflow-hidden">
          <div className="self-stretch flex flex-col py-[4px] px-[12px] justify-center rounded-[12px] overflow-hidden">
            <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[rgba(0,_0,_0,_0.4)]">{text}</p>
          </div>
          <div className="self-stretch flex flex-wrap gap-[4px] p-[8px] items-center rounded-[12px] overflow-hidden">
            <div className="flex justify-center items-center overflow-hidden">
              <div className="w-[16px] h-[16px] relative overflow-hidden">
                <svg className="absolute left-[5.5px] top-[3.5px] w-[5px] h-[9px] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 5 9" preserveAspectRatio="none" fill="none">
                  <path d="M0.159675 8.85355C-0.0532249 8.65829 -0.0532249 8.34171 0.159675 8.14645L3.75 4.85355C3.9629 4.65829 3.9629 4.34171 3.75 4.14645L0.159675 0.853553C-0.0532242 0.658291 -0.0532242 0.341709 0.159675 0.146446C0.372575 -0.0488155 0.717753 -0.0488155 0.930652 0.146446L4.52098 3.43934C5.15967 4.02513 5.15968 4.97487 4.52098 5.56066L0.930651 8.85355C0.717752 9.04882 0.372574 9.04882 0.159675 8.85355Z" fillRule="evenodd" clipRule="evenodd" fill="#000000" fillOpacity="0.2" />
                </svg>
              </div>
            </div>
            <div className="flex-1 min-w-0 flex flex-wrap gap-[8px] items-center rounded-[12px] overflow-hidden">
              <div className="flex justify-center items-center overflow-hidden">
                <div className="w-[20px] h-[20px] relative overflow-hidden">
                  <svg className="absolute left-[3.75px] top-[2.5px] w-[12.5px] h-[15px] opacity-[0.08] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 12.5 15" preserveAspectRatio="none" fill="none">
                    <path d="M11.875 0L0.625 0C0.45924 0 0.300269 0.0658481 0.183058 0.183058C0.0658481 0.300269 0 0.45924 0 0.625L0 14.375C0 14.5408 0.0658481 14.6997 0.183058 14.8169C0.300269 14.9342 0.45924 15 0.625 15L11.875 15C12.0408 15 12.1997 14.9342 12.3169 14.8169C12.4342 14.6997 12.5 14.5408 12.5 14.375L12.5 0.625C12.5 0.45924 12.4342 0.300269 12.3169 0.183058C12.1997 0.0658481 12.0408 2.77556e-16 11.875 0ZM6.25 10.625C5.75555 10.625 5.2722 10.4784 4.86107 10.2037C4.44995 9.92897 4.12952 9.53852 3.9403 9.08171C3.75108 8.62489 3.70157 8.12223 3.79804 7.63727C3.8945 7.15232 4.1326 6.70686 4.48223 6.35723C4.83186 6.0076 5.27732 5.7695 5.76227 5.67304C6.24723 5.57657 6.74989 5.62608 7.20671 5.8153C7.66352 6.00452 8.05397 6.32495 8.32867 6.73607C8.60338 7.1472 8.75 7.63055 8.75 8.125C8.75 8.78804 8.48661 9.42393 8.01777 9.89277C7.54893 10.3616 6.91304 10.625 6.25 10.625Z" fill="#000000" />
                  </svg>
                  <svg className="absolute left-[3.13px] top-[1.88px] w-[13.75px] h-[16.25px] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 13.75 16.25" preserveAspectRatio="none" fill="none">
                    <path d="M2.74922 13.625C2.8149 13.6744 2.88968 13.7103 2.96926 13.7307C3.04885 13.7512 3.13169 13.7557 3.21303 13.7441C3.29437 13.7325 3.37263 13.705 3.44332 13.6631C3.51401 13.6212 3.57575 13.5658 3.625 13.5C4.00341 12.9955 4.49409 12.5859 5.0582 12.3039C5.6223 12.0218 6.24432 11.875 6.875 11.875C7.50568 11.875 8.12771 12.0218 8.69181 12.3039C9.25591 12.5859 9.74659 12.9955 10.125 13.5C10.1742 13.5657 10.2359 13.621 10.3066 13.6628C10.3772 13.7046 10.4554 13.7321 10.5366 13.7437C10.6179 13.7553 10.7006 13.7508 10.7801 13.7304C10.8596 13.7101 10.9343 13.6742 11 13.625C11.0657 13.5758 11.121 13.5141 11.1628 13.4434C11.2046 13.3728 11.2321 13.2946 11.2437 13.2134C11.2553 13.1321 11.2508 13.0494 11.2304 12.9699C11.2101 12.8904 11.1742 12.8157 11.125 12.75C10.5716 12.008 9.83358 11.4238 8.98438 11.0555C9.44976 10.6306 9.77581 10.0749 9.91974 9.4614C10.0637 8.84789 10.0188 8.2052 9.7909 7.61767C9.56303 7.03014 9.16287 6.52523 8.64291 6.1692C8.12296 5.81316 7.50751 5.62265 6.87734 5.62265C6.24718 5.62265 5.63173 5.81316 5.11178 6.1692C4.59182 6.52523 4.19166 7.03014 3.96379 7.61767C3.73593 8.2052 3.69102 8.84789 3.83495 9.4614C3.97888 10.0749 4.30493 10.6306 4.77031 11.0555C3.9194 11.4231 3.17972 12.0074 2.625 12.75C2.52546 12.8825 2.48263 13.0491 2.50592 13.2132C2.52922 13.3773 2.61673 13.5254 2.74922 13.625ZM6.875 6.875C7.24584 6.875 7.60835 6.98497 7.91669 7.19099C8.22504 7.39702 8.46536 7.68986 8.60727 8.03247C8.74919 8.37508 8.78632 8.75208 8.71397 9.1158C8.64163 9.47951 8.46305 9.8136 8.20083 10.0758C7.9386 10.338 7.60451 10.5166 7.2408 10.589C6.87708 10.6613 6.50008 10.6242 6.15747 10.4823C5.81486 10.3404 5.52202 10.1 5.31599 9.79169C5.10997 9.48335 5 9.12084 5 8.75C5 8.25272 5.19754 7.77581 5.54917 7.42417C5.90081 7.07254 6.37772 6.875 6.875 6.875ZM12.5 0L1.25 0C0.918479 2.77556e-16 0.600537 0.131696 0.366116 0.366116C0.131696 0.600537 1.11022e-15 0.918479 0 1.25L0 15C5.55112e-16 15.3315 0.131696 15.6495 0.366116 15.8839C0.600537 16.1183 0.918479 16.25 1.25 16.25L12.5 16.25C12.8315 16.25 13.1495 16.1183 13.3839 15.8839C13.6183 15.6495 13.75 15.3315 13.75 15L13.75 1.25C13.75 0.918479 13.6183 0.600537 13.3839 0.366116C13.1495 0.131696 12.8315 2.77556e-16 12.5 0ZM12.5 15L1.25 15L1.25 1.25L12.5 1.25L12.5 15ZM3.75 3.125C3.75 2.95924 3.81585 2.80027 3.93306 2.68306C4.05027 2.56585 4.20924 2.5 4.375 2.5L9.375 2.5C9.54076 2.5 9.69973 2.56585 9.81694 2.68306C9.93415 2.80027 10 2.95924 10 3.125C10 3.29076 9.93415 3.44973 9.81694 3.56694C9.69973 3.68415 9.54076 3.75 9.375 3.75L4.375 3.75C4.20924 3.75 4.05027 3.68415 3.93306 3.56694C3.81585 3.44973 3.75 3.29076 3.75 3.125Z" fill="#000000" />
                  </svg>
                </div>
              </div>
              <div className="flex flex-col justify-center rounded-[12px] overflow-hidden">
                <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[#000000]">{text}</p>
              </div>
            </div>
          </div>
          <div className="self-stretch flex flex-wrap gap-[4px] p-[8px] items-center rounded-[12px] overflow-hidden">
            <div className="flex justify-center items-center opacity-[0] overflow-hidden">
              <div className="w-[16px] h-[16px] relative overflow-hidden">
                <svg className="absolute left-[5.5px] top-[3.5px] w-[5px] h-[9px] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 5 9" preserveAspectRatio="none" fill="none">
                  <path d="M0.159675 8.85355C-0.0532249 8.65829 -0.0532249 8.34171 0.159675 8.14645L3.75 4.85355C3.9629 4.65829 3.9629 4.34171 3.75 4.14645L0.159675 0.853553C-0.0532242 0.658291 -0.0532242 0.341709 0.159675 0.146446C0.372575 -0.0488155 0.717753 -0.0488155 0.930652 0.146446L4.52098 3.43934C5.15967 4.02513 5.15968 4.97487 4.52098 5.56066L0.930651 8.85355C0.717752 9.04882 0.372574 9.04882 0.159675 8.85355Z" fillRule="evenodd" clipRule="evenodd" fill="#000000" fillOpacity="0.2" />
                </svg>
              </div>
            </div>
            <div className="flex-1 min-w-0 flex flex-wrap gap-[8px] items-center rounded-[12px] overflow-hidden">
              <div className="flex justify-center items-center opacity-[0] overflow-hidden">
                <div className="w-[20px] h-[20px] bg-[rgba(0,_0,_0,_0.04)] rounded-[8px] [outline:0.5px_dashed_rgba(0,_0,_0,_0.8)] outline-offset-[-0.5px]" data-figma="DefaultIcon" />
              </div>
              <div className="flex flex-col justify-center rounded-[12px] overflow-hidden">
                <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[#000000]">{text}</p>
              </div>
            </div>
          </div>
          <div className="self-stretch flex flex-wrap gap-[4px] p-[8px] items-center rounded-[12px] overflow-hidden">
            <div className="flex justify-center items-center opacity-[0] overflow-hidden">
              <div className="w-[16px] h-[16px] relative overflow-hidden">
                <svg className="absolute left-[5.5px] top-[3.5px] w-[5px] h-[9px] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 5 9" preserveAspectRatio="none" fill="none">
                  <path d="M0.159675 8.85355C-0.0532249 8.65829 -0.0532249 8.34171 0.159675 8.14645L3.75 4.85355C3.9629 4.65829 3.9629 4.34171 3.75 4.14645L0.159675 0.853553C-0.0532242 0.658291 -0.0532242 0.341709 0.159675 0.146446C0.372575 -0.0488155 0.717753 -0.0488155 0.930652 0.146446L4.52098 3.43934C5.15967 4.02513 5.15968 4.97487 4.52098 5.56066L0.930651 8.85355C0.717752 9.04882 0.372574 9.04882 0.159675 8.85355Z" fillRule="evenodd" clipRule="evenodd" fill="#000000" fillOpacity="0.2" />
                </svg>
              </div>
            </div>
            <div className="flex-1 min-w-0 flex flex-wrap gap-[8px] items-center rounded-[12px] overflow-hidden">
              <div className="flex justify-center items-center opacity-[0] overflow-hidden">
                <div className="w-[20px] h-[20px] bg-[rgba(0,_0,_0,_0.04)] rounded-[8px] [outline:0.5px_dashed_rgba(0,_0,_0,_0.8)] outline-offset-[-0.5px]" data-figma="DefaultIcon" />
              </div>
              <div className="flex flex-col justify-center rounded-[12px] overflow-hidden">
                <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[#000000]">{text}</p>
              </div>
            </div>
          </div>
          <div className="self-stretch flex flex-wrap gap-[4px] p-[8px] items-center rounded-[12px] overflow-hidden">
            <div className="flex justify-center items-center opacity-[0] overflow-hidden">
              <div className="w-[16px] h-[16px] relative overflow-hidden">
                <svg className="absolute left-[5.5px] top-[3.5px] w-[5px] h-[9px] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 5 9" preserveAspectRatio="none" fill="none">
                  <path d="M0.159675 8.85355C-0.0532249 8.65829 -0.0532249 8.34171 0.159675 8.14645L3.75 4.85355C3.9629 4.65829 3.9629 4.34171 3.75 4.14645L0.159675 0.853553C-0.0532242 0.658291 -0.0532242 0.341709 0.159675 0.146446C0.372575 -0.0488155 0.717753 -0.0488155 0.930652 0.146446L4.52098 3.43934C5.15967 4.02513 5.15968 4.97487 4.52098 5.56066L0.930651 8.85355C0.717752 9.04882 0.372574 9.04882 0.159675 8.85355Z" fillRule="evenodd" clipRule="evenodd" fill="#000000" fillOpacity="0.2" />
                </svg>
              </div>
            </div>
            <div className="flex-1 min-w-0 flex flex-wrap gap-[8px] items-center rounded-[12px] overflow-hidden">
              <div className="flex justify-center items-center opacity-[0] overflow-hidden">
                <div className="w-[20px] h-[20px] bg-[rgba(0,_0,_0,_0.04)] rounded-[8px] [outline:0.5px_dashed_rgba(0,_0,_0,_0.8)] outline-offset-[-0.5px]" data-figma="DefaultIcon" />
              </div>
              <div className="flex flex-col justify-center rounded-[12px] overflow-hidden">
                <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[#000000]">{text}</p>
              </div>
            </div>
          </div>
          <div className="self-stretch flex flex-wrap gap-[4px] p-[8px] items-center rounded-[12px] overflow-hidden">
            <div className="flex justify-center items-center opacity-[0] overflow-hidden">
              <div className="w-[16px] h-[16px] relative overflow-hidden">
                <svg className="absolute left-[5.5px] top-[3.5px] w-[5px] h-[9px] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 5 9" preserveAspectRatio="none" fill="none">
                  <path d="M0.159675 8.85355C-0.0532249 8.65829 -0.0532249 8.34171 0.159675 8.14645L3.75 4.85355C3.9629 4.65829 3.9629 4.34171 3.75 4.14645L0.159675 0.853553C-0.0532242 0.658291 -0.0532242 0.341709 0.159675 0.146446C0.372575 -0.0488155 0.717753 -0.0488155 0.930652 0.146446L4.52098 3.43934C5.15967 4.02513 5.15968 4.97487 4.52098 5.56066L0.930651 8.85355C0.717752 9.04882 0.372574 9.04882 0.159675 8.85355Z" fillRule="evenodd" clipRule="evenodd" fill="#000000" fillOpacity="0.2" />
                </svg>
              </div>
            </div>
            <div className="flex-1 min-w-0 flex flex-wrap gap-[8px] items-center rounded-[12px] overflow-hidden">
              <div className="flex justify-center items-center opacity-[0] overflow-hidden">
                <div className="w-[20px] h-[20px] bg-[rgba(0,_0,_0,_0.04)] rounded-[8px] [outline:0.5px_dashed_rgba(0,_0,_0,_0.8)] outline-offset-[-0.5px]" data-figma="DefaultIcon" />
              </div>
              <div className="flex flex-col justify-center rounded-[12px] overflow-hidden">
                <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[#000000]">{text}</p>
              </div>
            </div>
          </div>
          <div className="self-stretch flex flex-wrap gap-[4px] p-[8px] items-center rounded-[12px] overflow-hidden">
            <div className="flex justify-center items-center opacity-[0] overflow-hidden">
              <div className="w-[16px] h-[16px] relative overflow-hidden">
                <svg className="absolute left-[5.5px] top-[3.5px] w-[5px] h-[9px] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 5 9" preserveAspectRatio="none" fill="none">
                  <path d="M0.159675 8.85355C-0.0532249 8.65829 -0.0532249 8.34171 0.159675 8.14645L3.75 4.85355C3.9629 4.65829 3.9629 4.34171 3.75 4.14645L0.159675 0.853553C-0.0532242 0.658291 -0.0532242 0.341709 0.159675 0.146446C0.372575 -0.0488155 0.717753 -0.0488155 0.930652 0.146446L4.52098 3.43934C5.15967 4.02513 5.15968 4.97487 4.52098 5.56066L0.930651 8.85355C0.717752 9.04882 0.372574 9.04882 0.159675 8.85355Z" fillRule="evenodd" clipRule="evenodd" fill="#000000" fillOpacity="0.2" />
                </svg>
              </div>
            </div>
            <div className="flex-1 min-w-0 flex flex-wrap gap-[8px] items-center rounded-[12px] overflow-hidden">
              <div className="flex justify-center items-center opacity-[0] overflow-hidden">
                <div className="w-[20px] h-[20px] bg-[rgba(0,_0,_0,_0.04)] rounded-[8px] [outline:0.5px_dashed_rgba(0,_0,_0,_0.8)] outline-offset-[-0.5px]" data-figma="DefaultIcon" />
              </div>
              <div className="flex flex-col justify-center rounded-[12px] overflow-hidden">
                <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[#000000]">{text}</p>
              </div>
            </div>
          </div>
          <div className="self-stretch flex flex-wrap gap-[4px] p-[8px] items-center rounded-[12px] overflow-hidden">
            <div className="flex justify-center items-center overflow-hidden">
              <div className="w-[16px] h-[16px] relative overflow-hidden">
                <svg className="absolute left-[5.5px] top-[3.5px] w-[5px] h-[9px] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 5 9" preserveAspectRatio="none" fill="none">
                  <path d="M0.159675 8.85355C-0.0532249 8.65829 -0.0532249 8.34171 0.159675 8.14645L3.75 4.85355C3.9629 4.65829 3.9629 4.34171 3.75 4.14645L0.159675 0.853553C-0.0532242 0.658291 -0.0532242 0.341709 0.159675 0.146446C0.372575 -0.0488155 0.717753 -0.0488155 0.930652 0.146446L4.52098 3.43934C5.15967 4.02513 5.15968 4.97487 4.52098 5.56066L0.930651 8.85355C0.717752 9.04882 0.372574 9.04882 0.159675 8.85355Z" fillRule="evenodd" clipRule="evenodd" fill="#000000" fillOpacity="0.2" />
                </svg>
              </div>
            </div>
            <div className="flex-1 min-w-0 flex flex-wrap gap-[8px] items-center rounded-[12px] overflow-hidden">
              <div className="flex justify-center items-center overflow-hidden">
                <div className="w-[20px] h-[20px] relative overflow-hidden">
                  <svg className="absolute left-[2.5px] top-[3.75px] w-[15px] h-[12.5px] opacity-[0.08] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 15 12.5" preserveAspectRatio="none" fill="none">
                    <path d="M14.375 0L0.625 0C0.45924 0 0.300269 0.0658481 0.183058 0.183058C0.0658481 0.300269 2.77556e-16 0.45924 0 0.625L0 11.875C0 12.0408 0.0658481 12.1997 0.183058 12.3169C0.300269 12.4342 0.45924 12.5 0.625 12.5L14.375 12.5C14.5408 12.5 14.6997 12.4342 14.8169 12.3169C14.9342 12.1997 15 12.0408 15 11.875L15 0.625C15 0.45924 14.9342 0.300269 14.8169 0.183058C14.6997 0.0658481 14.5408 0 14.375 0ZM5 7.5C4.62916 7.5 4.26665 7.39003 3.95831 7.18401C3.64996 6.97798 3.40964 6.68514 3.26773 6.34253C3.12581 5.99992 3.08868 5.62292 3.16103 5.25921C3.23337 4.89549 3.41195 4.5614 3.67417 4.29917C3.9364 4.03695 4.27049 3.85837 4.63421 3.78603C4.99792 3.71368 5.37492 3.75081 5.71753 3.89273C6.06014 4.03464 6.35298 4.27496 6.55901 4.58331C6.76503 4.89165 6.875 5.25416 6.875 5.625C6.875 6.12228 6.67746 6.59919 6.32583 6.95083C5.97419 7.30246 5.49728 7.5 5 7.5Z" fill="#000000" />
                  </svg>
                  <svg className="absolute left-[1.88px] top-[3.13px] w-[16.25px] h-[13.75px] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 16.25 13.75" preserveAspectRatio="none" fill="none">
                    <path d="M13.75 5.625C13.75 5.79076 13.6842 5.94973 13.5669 6.06694C13.4497 6.18415 13.2908 6.25 13.125 6.25L10 6.25C9.83424 6.25 9.67527 6.18415 9.55806 6.06694C9.44085 5.94973 9.375 5.79076 9.375 5.625C9.375 5.45924 9.44085 5.30027 9.55806 5.18306C9.67527 5.06585 9.83424 5 10 5L13.125 5C13.2908 5 13.4497 5.06585 13.5669 5.18306C13.6842 5.30027 13.75 5.45924 13.75 5.625ZM13.125 7.5L10 7.5C9.83424 7.5 9.67527 7.56585 9.55806 7.68306C9.44085 7.80027 9.375 7.95924 9.375 8.125C9.375 8.29076 9.44085 8.44973 9.55806 8.56694C9.67527 8.68415 9.83424 8.75 10 8.75L13.125 8.75C13.2908 8.75 13.4497 8.68415 13.5669 8.56694C13.6842 8.44973 13.75 8.29076 13.75 8.125C13.75 7.95924 13.6842 7.80027 13.5669 7.68306C13.4497 7.56585 13.2908 7.5 13.125 7.5ZM16.25 1.25L16.25 12.5C16.25 12.8315 16.1183 13.1495 15.8839 13.3839C15.6495 13.6183 15.3315 13.75 15 13.75L1.25 13.75C0.918479 13.75 0.600537 13.6183 0.366116 13.3839C0.131696 13.1495 2.77556e-16 12.8315 0 12.5L0 1.25C0 0.918479 0.131696 0.600537 0.366116 0.366116C0.600537 0.131696 0.918479 5.55112e-16 1.25 0L15 0C15.3315 5.55112e-16 15.6495 0.131696 15.8839 0.366116C16.1183 0.600537 16.25 0.918479 16.25 1.25ZM15 12.5L15 1.25L1.25 1.25L1.25 12.5L15 12.5ZM8.72969 9.84375C8.77113 10.0043 8.74708 10.1748 8.66284 10.3176C8.57859 10.4605 8.44105 10.564 8.28047 10.6055C8.11989 10.6469 7.94942 10.6229 7.80657 10.5386C7.66372 10.4544 7.56019 10.3168 7.51875 10.1562C7.31328 9.35469 6.49844 8.75 5.62422 8.75C4.75 8.75 3.93594 9.35469 3.72969 10.1562C3.68825 10.3168 3.58471 10.4544 3.44186 10.5386C3.29901 10.6229 3.12855 10.6469 2.96797 10.6055C2.80739 10.564 2.66985 10.4605 2.5856 10.3176C2.50136 10.1748 2.47731 10.0043 2.51875 9.84375C2.72156 9.08887 3.20098 8.43793 3.86172 8.02031C3.5106 7.67128 3.27102 7.22585 3.17335 6.74049C3.07568 6.25513 3.12432 5.7517 3.3131 5.29402C3.50188 4.83634 3.8223 4.44501 4.23375 4.16965C4.64519 3.89429 5.12913 3.74729 5.62422 3.74729C6.11931 3.74729 6.60325 3.89429 7.01469 4.16965C7.42614 4.44501 7.74656 4.83634 7.93534 5.29402C8.12412 5.7517 8.17276 6.25513 8.07509 6.74049C7.97742 7.22585 7.73784 7.67128 7.38672 8.02031C8.04818 8.43733 8.52803 9.08847 8.73047 9.84375L8.72969 9.84375ZM5.625 7.5C5.87223 7.5 6.1139 7.42669 6.31946 7.28934C6.52502 7.15199 6.68524 6.95676 6.77985 6.72835C6.87446 6.49995 6.89921 6.24861 6.85098 6.00614C6.80275 5.76366 6.6837 5.54093 6.50888 5.36612C6.33407 5.1913 6.11134 5.07225 5.86886 5.02402C5.62639 4.97579 5.37505 5.00054 5.14665 5.09515C4.91824 5.18976 4.72301 5.34998 4.58566 5.55554C4.44831 5.7611 4.375 6.00277 4.375 6.25C4.375 6.58152 4.5067 6.89946 4.74112 7.13388C4.97554 7.3683 5.29348 7.5 5.625 7.5Z" fill="#000000" />
                  </svg>
                </div>
              </div>
              <div className="flex flex-col justify-center rounded-[12px] overflow-hidden">
                <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[#000000]">{text}</p>
              </div>
            </div>
          </div>
          <div className="self-stretch flex flex-wrap gap-[4px] p-[8px] items-center rounded-[12px] overflow-hidden">
            <div className="flex justify-center items-center overflow-hidden">
              <div className="w-[16px] h-[16px] relative overflow-hidden">
                <svg className="absolute left-[5.5px] top-[3.5px] w-[5px] h-[9px] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 5 9" preserveAspectRatio="none" fill="none">
                  <path d="M0.159675 8.85355C-0.0532249 8.65829 -0.0532249 8.34171 0.159675 8.14645L3.75 4.85355C3.9629 4.65829 3.9629 4.34171 3.75 4.14645L0.159675 0.853553C-0.0532242 0.658291 -0.0532242 0.341709 0.159675 0.146446C0.372575 -0.0488155 0.717753 -0.0488155 0.930652 0.146446L4.52098 3.43934C5.15967 4.02513 5.15968 4.97487 4.52098 5.56066L0.930651 8.85355C0.717752 9.04882 0.372574 9.04882 0.159675 8.85355Z" fillRule="evenodd" clipRule="evenodd" fill="#000000" fillOpacity="0.2" />
                </svg>
              </div>
            </div>
            <div className="flex-1 min-w-0 flex flex-wrap gap-[8px] items-center rounded-[12px] overflow-hidden">
              <div className="flex justify-center items-center overflow-hidden">
                <div className="w-[20px] h-[20px] relative overflow-hidden">
                  <svg className="absolute left-[2.5px] top-[4.38px] w-[15px] h-[10px] opacity-[0.08] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 15 10" preserveAspectRatio="none" fill="none">
                    <path d="M10.625 6.875C10.625 7.49307 10.4417 8.09725 10.0983 8.61116C9.75496 9.12506 9.26691 9.5256 8.69589 9.76212C8.12487 9.99865 7.49653 10.0605 6.89034 9.93995C6.28415 9.81938 5.72733 9.52175 5.29029 9.08471C4.85325 8.64767 4.55563 8.09085 4.43505 7.48466C4.31447 6.87847 4.37635 6.25013 4.61288 5.67911C4.8494 5.10809 5.24994 4.62004 5.76384 4.27666C6.27775 3.93328 6.88193 3.75 7.5 3.75C8.3288 3.75 9.12366 4.07924 9.70971 4.66529C10.2958 5.25134 10.625 6.0462 10.625 6.875ZM2.5 0C2.00555 5.55112e-16 1.5222 0.146622 1.11108 0.421326C0.699953 0.696029 0.379521 1.08648 0.190302 1.54329C0.0010832 2.00011 -0.0484251 2.50277 0.0480379 2.98773C0.144501 3.47268 0.382603 3.91814 0.732234 4.26777C1.08187 4.6174 1.52732 4.8555 2.01228 4.95196C2.49723 5.04843 2.99989 4.99892 3.45671 4.8097C3.91353 4.62048 4.30397 4.30005 4.57868 3.88893C4.85338 3.4778 5 2.99445 5 2.5C5 1.83696 4.73661 1.20107 4.26777 0.732233C3.79893 0.263392 3.16304 5.55112e-16 2.5 0ZM12.5 0C12.0055 5.55112e-16 11.5222 0.146622 11.1111 0.421326C10.7 0.696029 10.3795 1.08648 10.1903 1.54329C10.0011 2.00011 9.95157 2.50277 10.048 2.98773C10.1445 3.47268 10.3826 3.91814 10.7322 4.26777C11.0819 4.6174 11.5273 4.8555 12.0123 4.95196C12.4972 5.04843 12.9999 4.99892 13.4567 4.8097C13.9135 4.62048 14.304 4.30005 14.5787 3.88893C14.8534 3.4778 15 2.99445 15 2.5C15 1.83696 14.7366 1.20107 14.2678 0.732233C13.7989 0.263392 13.163 5.55112e-16 12.5 0Z" fill="#000000" />
                  </svg>
                  <svg className="absolute left-[0.62px] top-[3.75px] w-[18.75px] h-[13.77px] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 18.75 13.77" preserveAspectRatio="none" fill="none">
                    <path d="M18.5002 7.99933C18.4346 8.04857 18.3599 8.0844 18.2803 8.10477C18.2008 8.12514 18.1181 8.12965 18.0368 8.11804C17.9556 8.10644 17.8774 8.07894 17.8068 8.03712C17.7362 7.9953 17.6745 7.93999 17.6252 7.87433C17.2485 7.36797 16.7582 6.95713 16.1937 6.67489C15.6292 6.39264 15.0063 6.24688 14.3752 6.24933C14.2095 6.24933 14.0505 6.18348 13.9333 6.06627C13.8161 5.94906 13.7502 5.79009 13.7502 5.62433C13.7502 5.45857 13.8161 5.29959 13.9333 5.18238C14.0505 5.06517 14.2095 4.99933 14.3752 4.99933C14.7259 4.99929 15.0696 4.90092 15.3671 4.71537C15.6647 4.52983 15.9043 4.26455 16.0587 3.94967C16.213 3.63479 16.276 3.28293 16.2404 2.93406C16.2048 2.58519 16.0721 2.25329 15.8573 1.97606C15.6426 1.69883 15.3544 1.48739 15.0255 1.36574C14.6966 1.2441 14.3401 1.21713 13.9967 1.28791C13.6532 1.35868 13.3365 1.52435 13.0824 1.76612C12.8284 2.00788 12.6473 2.31603 12.5596 2.65558C12.5391 2.73509 12.5031 2.80978 12.4537 2.87538C12.4043 2.94099 12.3425 2.99623 12.2718 3.03794C12.2011 3.07966 12.1228 3.10703 12.0415 3.1185C11.9602 3.12997 11.8774 3.12531 11.7979 3.10479C11.7184 3.08428 11.6437 3.0483 11.5781 2.99891C11.5125 2.94953 11.4572 2.8877 11.4155 2.81697C11.3738 2.74624 11.3464 2.66798 11.335 2.58667C11.3235 2.50536 11.3282 2.42259 11.3487 2.34308C11.4704 1.87223 11.7003 1.43628 12.0201 1.06991C12.3399 0.703548 12.7408 0.416882 13.1909 0.232724C13.641 0.0485662 14.1279 -0.0280009 14.6128 0.0091151C15.0977 0.0462311 15.5672 0.196006 15.984 0.446522C16.4009 0.697039 16.7535 1.04138 17.0138 1.45215C17.2741 1.86292 17.435 2.32878 17.4836 2.81267C17.5322 3.29655 17.4672 3.7851 17.2938 4.23944C17.1204 4.69378 16.8433 5.10138 16.4846 5.42979C17.3345 5.79776 18.0732 6.38168 18.6276 7.12354C18.6768 7.18937 18.7126 7.26427 18.7329 7.34394C18.7531 7.42362 18.7574 7.5065 18.7456 7.58786C18.7338 7.66921 18.706 7.74743 18.6639 7.81803C18.6218 7.88864 18.5662 7.95025 18.5002 7.99933ZM14.2909 12.8118C14.3345 12.883 14.3634 12.9621 14.376 13.0447C14.3885 13.1272 14.3844 13.2114 14.3639 13.2923C14.3434 13.3732 14.3069 13.4491 14.2565 13.5157C14.2061 13.5822 14.143 13.638 14.0707 13.6798C13.9984 13.7215 13.9185 13.7484 13.8357 13.7587C13.7529 13.7691 13.6688 13.7628 13.5885 13.7401C13.5082 13.7175 13.4332 13.679 13.368 13.6269C13.3028 13.5748 13.2487 13.5102 13.2088 13.4368C12.8151 12.7703 12.2544 12.218 11.582 11.8343C10.9097 11.4506 10.149 11.2488 9.37485 11.2488C8.60073 11.2488 7.83999 11.4506 7.16766 11.8343C6.49533 12.218 5.93463 12.7703 5.54086 13.4368C5.50179 13.5115 5.44801 13.5775 5.38277 13.6309C5.31752 13.6843 5.24215 13.7239 5.1612 13.7474C5.08024 13.7709 4.99537 13.7777 4.9117 13.7676C4.82802 13.7574 4.74726 13.7304 4.67428 13.6882C4.6013 13.646 4.53761 13.5895 4.48704 13.5221C4.43647 13.4547 4.40006 13.3777 4.38001 13.2958C4.35995 13.2139 4.35667 13.1289 4.37035 13.0457C4.38403 12.9625 4.41439 12.883 4.45961 12.8118C5.06555 11.7707 5.98945 10.9514 7.09555 10.4743C6.47315 9.99779 6.01573 9.3382 5.78758 8.58825C5.55943 7.83831 5.57203 7.03573 5.82361 6.29331C6.07518 5.5509 6.55308 4.90599 7.19014 4.44923C7.82719 3.99247 8.59136 3.74682 9.37524 3.74682C10.1591 3.74682 10.9233 3.99247 11.5603 4.44923C12.1974 4.90599 12.6753 5.5509 12.9269 6.29331C13.1784 7.03573 13.191 7.83831 12.9629 8.58825C12.7347 9.3382 12.2773 9.99779 11.6549 10.4743C12.761 10.9514 13.6849 11.7707 14.2909 12.8118ZM9.37524 9.99933C9.86969 9.99933 10.353 9.8527 10.7642 9.578C11.1753 9.3033 11.4957 8.91285 11.6849 8.45603C11.8742 7.99922 11.9237 7.49655 11.8272 7.0116C11.7307 6.52665 11.4926 6.08119 11.143 5.73156C10.7934 5.38193 10.3479 5.14383 9.86296 5.04736C9.37801 4.9509 8.87534 5.00041 8.41853 5.18963C7.96171 5.37885 7.57127 5.69928 7.29656 6.1104C7.02186 6.52152 6.87524 7.00487 6.87524 7.49933C6.87524 8.16237 7.13863 8.79825 7.60747 9.26709C8.07631 9.73593 8.7122 9.99933 9.37524 9.99933ZM5.00024 5.62433C5.00024 5.45857 4.93439 5.29959 4.81718 5.18238C4.69997 5.06517 4.541 4.99933 4.37524 4.99933C4.02456 4.99929 3.68091 4.90092 3.38334 4.71537C3.08576 4.52983 2.84619 4.26455 2.69182 3.94967C2.53746 3.63479 2.47449 3.28293 2.51008 2.93406C2.54566 2.58519 2.67837 2.25329 2.89313 1.97606C3.10789 1.69883 3.39609 1.48739 3.725 1.36574C4.05391 1.2441 4.41034 1.21713 4.7538 1.28791C5.09727 1.35868 5.414 1.52435 5.66803 1.76612C5.92206 2.00788 6.10319 2.31603 6.19086 2.65558C6.2323 2.81616 6.33583 2.9537 6.47869 3.03794C6.62154 3.12219 6.792 3.14623 6.95258 3.10479C7.11316 3.06335 7.2507 2.95982 7.33495 2.81697C7.41919 2.67412 7.44324 2.50366 7.4018 2.34308C7.28012 1.87223 7.05022 1.43628 6.7304 1.06991C6.41059 0.703548 6.00968 0.416882 5.55958 0.232724C5.10947 0.0485662 4.6226 -0.0280009 4.1377 0.0091151C3.6528 0.0462311 3.18326 0.196006 2.76643 0.446522C2.3496 0.697039 1.99699 1.04138 1.73666 1.45215C1.47633 1.86292 1.31546 2.32878 1.26685 2.81267C1.21825 3.29655 1.28325 3.7851 1.45668 4.23944C1.63011 4.69378 1.90719 5.10138 2.26586 5.42979C1.41686 5.79811 0.67892 6.382 0.125237 7.12354C0.0256773 7.25615 -0.0171264 7.42288 0.00624235 7.58705C0.0296111 7.75121 0.117238 7.89938 0.249846 7.99894C0.382455 8.0985 0.549182 8.1413 0.713349 8.11793C0.877517 8.09456 1.02568 8.00693 1.12524 7.87433C1.50195 7.36797 1.99228 6.95713 2.55677 6.67489C3.12125 6.39264 3.74413 6.24688 4.37524 6.24933C4.541 6.24933 4.69997 6.18348 4.81718 6.06627C4.93439 5.94906 5.00024 5.79009 5.00024 5.62433Z" fill="#000000" />
                  </svg>
                </div>
              </div>
              <div className="flex flex-col justify-center rounded-[12px] overflow-hidden">
                <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[#000000]">{text}</p>
              </div>
            </div>
          </div>
          <div className="self-stretch flex flex-wrap gap-[4px] p-[8px] items-center rounded-[12px] overflow-hidden">
            <div className="flex justify-center items-center overflow-hidden">
              <div className="w-[16px] h-[16px] relative overflow-hidden">
                <svg className="absolute left-[5.5px] top-[3.5px] w-[5px] h-[9px] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 5 9" preserveAspectRatio="none" fill="none">
                  <path d="M0.159675 8.85355C-0.0532249 8.65829 -0.0532249 8.34171 0.159675 8.14645L3.75 4.85355C3.9629 4.65829 3.9629 4.34171 3.75 4.14645L0.159675 0.853553C-0.0532242 0.658291 -0.0532242 0.341709 0.159675 0.146446C0.372575 -0.0488155 0.717753 -0.0488155 0.930652 0.146446L4.52098 3.43934C5.15967 4.02513 5.15968 4.97487 4.52098 5.56066L0.930651 8.85355C0.717752 9.04882 0.372574 9.04882 0.159675 8.85355Z" fillRule="evenodd" clipRule="evenodd" fill="#000000" fillOpacity="0.2" />
                </svg>
              </div>
            </div>
            <div className="flex-1 min-w-0 flex flex-wrap gap-[8px] items-center rounded-[12px] overflow-hidden">
              <div className="flex justify-center items-center overflow-hidden">
                <div className="w-[20px] h-[20px] relative overflow-hidden">
                  <svg className="absolute left-[3.13px] top-[3.13px] w-[3.13px] h-[13.75px] opacity-[0.08] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 3.13 13.75" preserveAspectRatio="none" fill="none">
                    <path d="M3.125 5.55112e-16L3.125 13.75L0.625 13.75C0.45924 13.75 0.300269 13.6842 0.183058 13.5669C0.0658481 13.4497 0 13.2908 0 13.125L0 0.625C0 0.45924 0.0658481 0.300269 0.183058 0.183058C0.300269 0.0658481 0.45924 0 0.625 5.55112e-16L3.125 5.55112e-16Z" fill="#000000" />
                  </svg>
                  <svg className="absolute left-[2.5px] top-[2.5px] w-[15px] h-[15px] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 15 15" preserveAspectRatio="none" fill="none">
                    <path d="M11.875 6.25C11.875 6.41576 11.8092 6.57473 11.6919 6.69194C11.5747 6.80915 11.4158 6.875 11.25 6.875L6.25 6.875C6.08424 6.875 5.92527 6.80915 5.80806 6.69194C5.69085 6.57473 5.625 6.41576 5.625 6.25C5.625 6.08424 5.69085 5.92527 5.80806 5.80806C5.92527 5.69085 6.08424 5.625 6.25 5.625L11.25 5.625C11.4158 5.625 11.5747 5.69085 11.6919 5.80806C11.8092 5.92527 11.875 6.08424 11.875 6.25ZM11.25 8.125L6.25 8.125C6.08424 8.125 5.92527 8.19085 5.80806 8.30806C5.69085 8.42527 5.625 8.58424 5.625 8.75C5.625 8.91576 5.69085 9.07473 5.80806 9.19194C5.92527 9.30915 6.08424 9.375 6.25 9.375L11.25 9.375C11.4158 9.375 11.5747 9.30915 11.6919 9.19194C11.8092 9.07473 11.875 8.91576 11.875 8.75C11.875 8.58424 11.8092 8.42527 11.6919 8.30806C11.5747 8.19085 11.4158 8.125 11.25 8.125ZM15 1.25L15 13.75C15 14.0815 14.8683 14.3995 14.6339 14.6339C14.3995 14.8683 14.0815 15 13.75 15L1.25 15C0.918479 15 0.600537 14.8683 0.366116 14.6339C0.131696 14.3995 8.32667e-16 14.0815 0 13.75L0 1.25C0 0.918479 0.131696 0.600537 0.366116 0.366116C0.600537 0.131696 0.918479 5.55112e-16 1.25 0L13.75 0C14.0815 5.55112e-16 14.3995 0.131696 14.6339 0.366116C14.8683 0.600537 15 0.918479 15 1.25ZM1.25 13.75L3.125 13.75L3.125 1.25L1.25 1.25L1.25 13.75ZM13.75 13.75L13.75 1.25L4.375 1.25L4.375 13.75L13.75 13.75Z" fill="#000000" />
                  </svg>
                </div>
              </div>
              <div className="flex flex-col justify-center rounded-[12px] overflow-hidden">
                <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[#000000]">{text}</p>
              </div>
            </div>
          </div>
          <div className="self-stretch flex flex-wrap gap-[4px] p-[8px] items-center rounded-[12px] overflow-hidden">
            <div className="flex justify-center items-center overflow-hidden">
              <div className="w-[16px] h-[16px] relative overflow-hidden">
                <svg className="absolute left-[5.5px] top-[3.5px] w-[5px] h-[9px] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 5 9" preserveAspectRatio="none" fill="none">
                  <path d="M0.159675 8.85355C-0.0532249 8.65829 -0.0532249 8.34171 0.159675 8.14645L3.75 4.85355C3.9629 4.65829 3.9629 4.34171 3.75 4.14645L0.159675 0.853553C-0.0532242 0.658291 -0.0532242 0.341709 0.159675 0.146446C0.372575 -0.0488155 0.717753 -0.0488155 0.930652 0.146446L4.52098 3.43934C5.15967 4.02513 5.15968 4.97487 4.52098 5.56066L0.930651 8.85355C0.717752 9.04882 0.372574 9.04882 0.159675 8.85355Z" fillRule="evenodd" clipRule="evenodd" fill="#000000" fillOpacity="0.2" />
                </svg>
              </div>
            </div>
            <div className="flex-1 min-w-0 flex flex-wrap gap-[8px] items-center rounded-[12px] overflow-hidden">
              <div className="flex justify-center items-center overflow-hidden">
                <div className="w-[20px] h-[20px] relative overflow-hidden">
                  <svg className="absolute left-[7.2px] top-[6.26px] w-[10.93px] h-[11.24px] opacity-[0.08] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 10.93 11.24" preserveAspectRatio="none" fill="none">
                    <path d="M10.9297 5.61562L10.9297 10.7719C10.9297 10.8962 10.8803 11.0154 10.7924 11.1033C10.7045 11.1912 10.5853 11.2406 10.4609 11.2406L5.30469 11.2406C4.14123 11.2409 3.00631 10.8804 2.05627 10.2088C1.10623 9.53721 0.387819 8.58754 0 7.49062L0.304688 7.49062C1.79653 7.49062 3.22727 6.89799 4.28216 5.8431C5.33705 4.78821 5.92969 3.35747 5.92969 1.86562C5.93008 1.23023 5.82256 0.599389 5.61172 0C7.04809 0.0785192 8.3998 0.704362 9.38893 1.74885C10.3781 2.79335 10.9294 4.1771 10.9297 5.61562Z" fill="#000000" />
                  </svg>
                  <svg className="absolute left-[1.25px] top-[1.88px] w-[17.5px] h-[16.25px] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 17.5 16.25" preserveAspectRatio="none" fill="none">
                    <path d="M11.9977 3.79502C11.432 2.47077 10.4265 1.38246 9.15101 0.714068C7.87553 0.045679 6.40839 -0.161776 4.9976 0.126775C3.58682 0.415326 2.31895 1.18218 1.40834 2.29769C0.497729 3.41321 0.000248318 4.80894 0 6.24893L0 11.4052C2.77556e-16 11.6953 0.115234 11.9735 0.320352 12.1786C0.52547 12.3837 0.803669 12.4989 1.09375 12.4989L5.52109 12.4989C6.00882 13.6127 6.81026 14.5604 7.82758 15.2263C8.84491 15.8923 10.0341 16.2476 11.25 16.2489L16.4062 16.2489C16.6963 16.2489 16.9745 16.1337 17.1796 15.9286C17.3848 15.7235 17.5 15.4453 17.5 15.1552L17.5 9.99893C17.4997 8.47101 16.9397 6.99613 15.9259 5.85303C14.9121 4.70993 13.5146 3.9778 11.9977 3.79502ZM1.25 6.24893C1.25 5.26002 1.54324 4.29333 2.09265 3.47108C2.64206 2.64883 3.42295 2.00797 4.33658 1.62953C5.25021 1.2511 6.25555 1.15208 7.22545 1.34501C8.19536 1.53793 9.08627 2.01413 9.78553 2.7134C10.4848 3.41266 10.961 4.30357 11.1539 5.27348C11.3469 6.24338 11.2478 7.24872 10.8694 8.16235C10.491 9.07598 9.8501 9.85687 9.02785 10.4063C8.2056 10.9557 7.23891 11.2489 6.25 11.2489L1.25 11.2489L1.25 6.24893ZM16.25 14.9989L11.25 14.9989C10.3659 14.9979 9.49775 14.763 8.73375 14.318C7.96976 13.8731 7.3371 13.2339 6.9 12.4653C7.75603 12.3765 8.58445 12.1117 9.33328 11.6875C10.0821 11.2633 10.7352 10.6889 11.2515 10.0004C11.7678 9.31181 12.1362 8.52397 12.3336 7.68628C12.5309 6.8486 12.553 5.97915 12.3984 5.13252C13.4947 5.39125 14.4716 6.01258 15.1706 6.89583C15.8697 7.77909 16.25 8.87251 16.25 9.99893L16.25 14.9989Z" fill="#000000" />
                  </svg>
                </div>
              </div>
              <div className="flex flex-col justify-center rounded-[12px] overflow-hidden">
                <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[#000000]">{text}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute left-[1160px] top-[0px] w-[280px] h-[1024px] flex flex-col gap-[16px] p-[16px] shadow-[inset_0_0_0_1px_rgba(0,_0,_0,_0.1)] overflow-hidden">
        <div className="self-stretch flex flex-col gap-[4px] overflow-hidden">
          <div className="self-stretch flex flex-wrap gap-[8px] py-[8px] px-[4px] items-center rounded-[12px] overflow-hidden">
            <div className="flex-1 min-w-0 flex flex-col justify-center rounded-[12px] overflow-hidden">
              <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[#000000]">{text}</p>
            </div>
          </div>
          <div className="self-stretch flex flex-wrap gap-[8px] p-[8px] rounded-[12px] overflow-hidden">
            <div className="flex p-[4px] justify-center items-center bg-[#edeefc] rounded-[8px] overflow-hidden">
              <div className="w-[16px] h-[16px] relative overflow-hidden">
                <svg className="absolute left-[1.5px] top-[1px] w-[13px] h-[13.5px] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 13 13.5" preserveAspectRatio="none" fill="none">
                  <path d="M11.5 8.00028L12.5 8.00028C12.6326 8.00028 12.7598 7.9476 12.8536 7.85383C12.9473 7.76006 13 7.63289 13 7.50028C13 7.36767 12.9473 7.24049 12.8536 7.14672C12.7598 7.05296 12.6326 7.00028 12.5 7.00028L11.5 7.00028L11.5 6.00028L12.5 6.00028C12.6326 6.00028 12.7598 5.9476 12.8536 5.85383C12.9473 5.76006 13 5.63289 13 5.50028C13 5.36767 12.9473 5.24049 12.8536 5.14672C12.7598 5.05296 12.6326 5.00028 12.5 5.00028L11.475 5.00028C11.3646 3.90287 10.8933 2.87308 10.135 2.07215L11.3538 0.854028C11.4002 0.807573 11.4371 0.752423 11.4622 0.691726C11.4873 0.63103 11.5003 0.565975 11.5003 0.500278C11.5003 0.434581 11.4873 0.369527 11.4622 0.30883C11.4371 0.248133 11.4002 0.192983 11.3538 0.146528C11.3073 0.100073 11.2521 0.0632227 11.1914 0.0380813C11.1308 0.01294 11.0657 -1.38447e-09 11 0C10.9343 1.38447e-09 10.8692 0.01294 10.8086 0.0380813C10.7479 0.0632227 10.6927 0.100073 10.6462 0.146528L9.37813 1.41528C8.53649 0.819915 7.53093 0.500209 6.5 0.500209C5.46907 0.500209 4.46351 0.819915 3.62187 1.41528L2.35375 0.146528C2.25993 0.0527077 2.13268 0 2 0C1.86732 2.22045e-16 1.74007 0.0527077 1.64625 0.146528C1.55243 0.240348 1.49972 0.367596 1.49972 0.500278C1.49972 0.63296 1.55243 0.760208 1.64625 0.854028L2.865 2.07215C2.1067 2.87308 1.63544 3.90287 1.525 5.00028L0.5 5.00028C0.367392 5.00028 0.240215 5.05296 0.146447 5.14672C0.0526784 5.24049 4.44089e-16 5.36767 0 5.50028C2.22045e-16 5.63289 0.0526784 5.76006 0.146447 5.85383C0.240215 5.9476 0.367392 6.00028 0.5 6.00028L1.5 6.00028L1.5 7.00028L0.5 7.00028C0.367392 7.00028 0.240215 7.05296 0.146447 7.14672C0.0526784 7.24049 4.44089e-16 7.36767 0 7.50028C2.22045e-16 7.63289 0.0526784 7.76006 0.146447 7.85383C0.240215 7.9476 0.367392 8.00028 0.5 8.00028L1.5 8.00028L1.5 8.50028C1.5 8.66903 1.50875 8.8359 1.525 9.00028L0.5 9.00028C0.367392 9.00028 0.240215 9.05296 0.146447 9.14672C0.0526784 9.24049 4.44089e-16 9.36767 0 9.50028C2.22045e-16 9.63289 0.0526784 9.76006 0.146447 9.85383C0.240215 9.9476 0.367392 10.0003 0.5 10.0003L1.73 10.0003C2.04904 11.0155 2.68366 11.9024 3.54155 12.5321C4.39944 13.1617 5.43584 13.5012 6.5 13.5012C7.56416 13.5012 8.60056 13.1617 9.45845 12.5321C10.3163 11.9024 10.951 11.0155 11.27 10.0003L12.5 10.0003C12.6326 10.0003 12.7598 9.9476 12.8536 9.85383C12.9473 9.76006 13 9.63289 13 9.50028C13 9.36767 12.9473 9.24049 12.8536 9.14672C12.7598 9.05296 12.6326 9.00028 12.5 9.00028L11.475 9.00028C11.4913 8.8359 11.5 8.66903 11.5 8.50028L11.5 8.00028ZM6.5 1.50028C7.47381 1.50149 8.41381 1.85752 9.14408 2.50174C9.87435 3.14596 10.3448 4.03422 10.4675 5.00028L2.53 5.00028C2.65271 4.03379 3.12356 3.14519 3.85435 2.50092C4.58515 1.85664 5.52576 1.50088 6.5 1.50028ZM7 12.4678L7 7.50028C7 7.36767 6.94732 7.24049 6.85355 7.14672C6.75979 7.05296 6.63261 7.00028 6.5 7.00028C6.36739 7.00028 6.24021 7.05296 6.14645 7.14672C6.05268 7.24049 6 7.36767 6 7.50028L6 12.4678C5.03394 12.3451 4.14568 11.8746 3.50146 11.1444C2.85724 10.4141 2.50121 9.47409 2.5 8.50028L2.5 6.00028L10.5 6.00028L10.5 8.50028C10.4988 9.47409 10.1428 10.4141 9.49854 11.1444C8.85432 11.8746 7.96606 12.3451 7 12.4678Z" fill="#000000" />
                </svg>
              </div>
            </div>
            <div className="flex-1 min-w-0 flex flex-col justify-center rounded-[12px] overflow-hidden">
              <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[#000000]">{text}</p>
              <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-[rgba(0,_0,_0,_0.4)]">{text2}</p>
            </div>
          </div>
          <div className="self-stretch flex flex-wrap gap-[8px] p-[8px] rounded-[12px] overflow-hidden">
            <div className="flex p-[4px] justify-center items-center bg-[#e6f1fd] rounded-[8px] overflow-hidden">
              <div className="w-[16px] h-[16px] relative overflow-hidden">
                <svg className="absolute left-[1.49px] top-[1.5px] w-[13.01px] h-[12.51px] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 13.01 12.51" preserveAspectRatio="none" fill="none">
                  <path d="M12.9388 11.7517C11.9869 10.1061 10.52 8.92607 8.80815 8.3667C9.65492 7.86261 10.3128 7.0945 10.6808 6.18032C11.0488 5.26614 11.1065 4.25645 10.8451 3.3063C10.5836 2.35615 10.0176 1.51807 9.23376 0.920778C8.44994 0.323485 7.49173 4.44089e-16 6.50627 0C5.52082 4.44089e-16 4.5626 0.323485 3.77879 0.920778C2.99497 1.51807 2.42889 2.35615 2.16749 3.3063C1.90608 4.25645 1.96379 5.26614 2.33176 6.18032C2.69974 7.0945 3.35763 7.86261 4.2044 8.3667C2.49252 8.92545 1.02565 10.1055 0.0737727 11.7517C0.0388658 11.8086 0.0157123 11.872 0.00567824 11.938C-0.00435578 12.004 -0.00106704 12.0713 0.0153504 12.136C0.0317679 12.2008 0.0609815 12.2615 0.101268 12.3148C0.141554 12.368 0.192096 12.4127 0.249913 12.4461C0.30773 12.4795 0.371651 12.5009 0.437903 12.5092C0.504155 12.5175 0.571397 12.5125 0.635661 12.4943C0.699925 12.4762 0.759911 12.4454 0.812077 12.4038C0.864244 12.3621 0.907536 12.3104 0.939398 12.2517C2.1169 10.2167 4.19815 9.0017 6.50627 9.0017C8.8144 9.0017 10.8956 10.2167 12.0731 12.2517C12.105 12.3104 12.1483 12.3621 12.2005 12.4038C12.2526 12.4454 12.3126 12.4762 12.3769 12.4943C12.4411 12.5125 12.5084 12.5175 12.5746 12.5092C12.6409 12.5009 12.7048 12.4795 12.7626 12.4461C12.8204 12.4127 12.871 12.368 12.9113 12.3148C12.9516 12.2615 12.9808 12.2008 12.9972 12.136C13.0136 12.0713 13.0169 12.004 13.0069 11.938C12.9968 11.872 12.9737 11.8086 12.9388 11.7517ZM3.00627 4.5017C3.00627 3.80947 3.21154 3.13278 3.59613 2.5572C3.98071 1.98163 4.52734 1.53303 5.16688 1.26812C5.80642 1.00322 6.51016 0.933903 7.18909 1.06895C7.86802 1.204 8.49166 1.53734 8.98115 2.02683C9.47063 2.51631 9.80397 3.13995 9.93902 3.81888C10.0741 4.49782 10.0048 5.20155 9.73985 5.84109C9.47494 6.48063 9.02634 7.02726 8.45077 7.41184C7.8752 7.79643 7.19851 8.0017 6.50627 8.0017C5.57832 8.00071 4.68866 7.63164 4.0325 6.97548C3.37633 6.31932 3.00727 5.42965 3.00627 4.5017Z" fill="#000000" />
                </svg>
              </div>
            </div>
            <div className="flex-1 min-w-0 flex flex-col justify-center rounded-[12px] overflow-hidden">
              <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[#000000]">{text}</p>
              <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-[rgba(0,_0,_0,_0.4)]">{text2}</p>
            </div>
          </div>
          <div className="self-stretch flex flex-wrap gap-[8px] p-[8px] rounded-[12px] overflow-hidden">
            <div className="flex p-[4px] justify-center items-center bg-[#edeefc] rounded-[8px] overflow-hidden">
              <div className="w-[16px] h-[16px] relative overflow-hidden">
                <svg className="absolute left-[1.5px] top-[1px] w-[13px] h-[13.5px] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 13 13.5" preserveAspectRatio="none" fill="none">
                  <path d="M11.5 8.00028L12.5 8.00028C12.6326 8.00028 12.7598 7.9476 12.8536 7.85383C12.9473 7.76006 13 7.63289 13 7.50028C13 7.36767 12.9473 7.24049 12.8536 7.14672C12.7598 7.05296 12.6326 7.00028 12.5 7.00028L11.5 7.00028L11.5 6.00028L12.5 6.00028C12.6326 6.00028 12.7598 5.9476 12.8536 5.85383C12.9473 5.76006 13 5.63289 13 5.50028C13 5.36767 12.9473 5.24049 12.8536 5.14672C12.7598 5.05296 12.6326 5.00028 12.5 5.00028L11.475 5.00028C11.3646 3.90287 10.8933 2.87308 10.135 2.07215L11.3538 0.854028C11.4002 0.807573 11.4371 0.752423 11.4622 0.691726C11.4873 0.63103 11.5003 0.565975 11.5003 0.500278C11.5003 0.434581 11.4873 0.369527 11.4622 0.30883C11.4371 0.248133 11.4002 0.192983 11.3538 0.146528C11.3073 0.100073 11.2521 0.0632227 11.1914 0.0380813C11.1308 0.01294 11.0657 -1.38447e-09 11 0C10.9343 1.38447e-09 10.8692 0.01294 10.8086 0.0380813C10.7479 0.0632227 10.6927 0.100073 10.6462 0.146528L9.37813 1.41528C8.53649 0.819915 7.53093 0.500209 6.5 0.500209C5.46907 0.500209 4.46351 0.819915 3.62187 1.41528L2.35375 0.146528C2.25993 0.0527077 2.13268 0 2 0C1.86732 2.22045e-16 1.74007 0.0527077 1.64625 0.146528C1.55243 0.240348 1.49972 0.367596 1.49972 0.500278C1.49972 0.63296 1.55243 0.760208 1.64625 0.854028L2.865 2.07215C2.1067 2.87308 1.63544 3.90287 1.525 5.00028L0.5 5.00028C0.367392 5.00028 0.240215 5.05296 0.146447 5.14672C0.0526784 5.24049 4.44089e-16 5.36767 0 5.50028C2.22045e-16 5.63289 0.0526784 5.76006 0.146447 5.85383C0.240215 5.9476 0.367392 6.00028 0.5 6.00028L1.5 6.00028L1.5 7.00028L0.5 7.00028C0.367392 7.00028 0.240215 7.05296 0.146447 7.14672C0.0526784 7.24049 4.44089e-16 7.36767 0 7.50028C2.22045e-16 7.63289 0.0526784 7.76006 0.146447 7.85383C0.240215 7.9476 0.367392 8.00028 0.5 8.00028L1.5 8.00028L1.5 8.50028C1.5 8.66903 1.50875 8.8359 1.525 9.00028L0.5 9.00028C0.367392 9.00028 0.240215 9.05296 0.146447 9.14672C0.0526784 9.24049 4.44089e-16 9.36767 0 9.50028C2.22045e-16 9.63289 0.0526784 9.76006 0.146447 9.85383C0.240215 9.9476 0.367392 10.0003 0.5 10.0003L1.73 10.0003C2.04904 11.0155 2.68366 11.9024 3.54155 12.5321C4.39944 13.1617 5.43584 13.5012 6.5 13.5012C7.56416 13.5012 8.60056 13.1617 9.45845 12.5321C10.3163 11.9024 10.951 11.0155 11.27 10.0003L12.5 10.0003C12.6326 10.0003 12.7598 9.9476 12.8536 9.85383C12.9473 9.76006 13 9.63289 13 9.50028C13 9.36767 12.9473 9.24049 12.8536 9.14672C12.7598 9.05296 12.6326 9.00028 12.5 9.00028L11.475 9.00028C11.4913 8.8359 11.5 8.66903 11.5 8.50028L11.5 8.00028ZM6.5 1.50028C7.47381 1.50149 8.41381 1.85752 9.14408 2.50174C9.87435 3.14596 10.3448 4.03422 10.4675 5.00028L2.53 5.00028C2.65271 4.03379 3.12356 3.14519 3.85435 2.50092C4.58515 1.85664 5.52576 1.50088 6.5 1.50028ZM7 12.4678L7 7.50028C7 7.36767 6.94732 7.24049 6.85355 7.14672C6.75979 7.05296 6.63261 7.00028 6.5 7.00028C6.36739 7.00028 6.24021 7.05296 6.14645 7.14672C6.05268 7.24049 6 7.36767 6 7.50028L6 12.4678C5.03394 12.3451 4.14568 11.8746 3.50146 11.1444C2.85724 10.4141 2.50121 9.47409 2.5 8.50028L2.5 6.00028L10.5 6.00028L10.5 8.50028C10.4988 9.47409 10.1428 10.4141 9.49854 11.1444C8.85432 11.8746 7.96606 12.3451 7 12.4678Z" fill="#000000" />
                </svg>
              </div>
            </div>
            <div className="flex-1 min-w-0 flex flex-col justify-center rounded-[12px] overflow-hidden">
              <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[#000000]">{text}</p>
              <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-[rgba(0,_0,_0,_0.4)]">{text2}</p>
            </div>
          </div>
          <div className="self-stretch flex flex-wrap gap-[8px] p-[8px] rounded-[12px] overflow-hidden">
            <div className="flex p-[4px] justify-center items-center bg-[#e6f1fd] rounded-[8px] overflow-hidden">
              <div className="w-[16px] h-[16px] relative overflow-hidden">
                <svg className="absolute left-[0.5px] top-[2.59px] w-[15px] h-[10.82px] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 15 10.82" preserveAspectRatio="none" fill="none">
                  <path d="M7.50406 2.90845C7.00961 2.90845 6.52626 3.05508 6.11514 3.32978C5.70401 3.60448 5.38358 3.99493 5.19436 4.45175C5.00514 4.90856 4.95564 5.41123 5.0521 5.89618C5.14856 6.38113 5.38666 6.82659 5.73629 7.17622C6.08593 7.52585 6.53138 7.76395 7.01634 7.86042C7.50129 7.95688 8.00395 7.90737 8.46077 7.71815C8.91759 7.52893 9.30803 7.2085 9.58274 6.79738C9.85744 6.38626 10.0041 5.90291 10.0041 5.40845C10.0041 4.74541 9.74067 4.10953 9.27183 3.64069C8.80299 3.17185 8.1671 2.90845 7.50406 2.90845ZM7.50406 6.90845C7.20739 6.90845 6.91738 6.82048 6.67071 6.65566C6.42403 6.49084 6.23177 6.25657 6.11824 5.98248C6.00471 5.70839 5.97501 5.40679 6.03288 5.11582C6.09076 4.82485 6.23362 4.55757 6.4434 4.34779C6.65318 4.13802 6.92045 3.99515 7.21143 3.93728C7.5024 3.8794 7.804 3.9091 8.07809 4.02263C8.35218 4.13617 8.58644 4.32843 8.75127 4.5751C8.91609 4.82177 9.00406 5.11178 9.00406 5.40845C9.00406 5.80628 8.84603 6.18781 8.56472 6.46911C8.28342 6.75042 7.90189 6.90845 7.50406 6.90845ZM12.1109 7.3547C11.8961 7.86257 11.5988 8.33139 11.2309 8.7422C11.1419 8.83858 11.0185 8.89608 10.8874 8.90228C10.7563 8.90849 10.628 8.86292 10.5303 8.77539C10.4325 8.68787 10.373 8.56541 10.3647 8.43444C10.3564 8.30347 10.4 8.17449 10.4859 8.07533C11.1425 7.34229 11.5055 6.39282 11.5055 5.40877C11.5055 4.42471 11.1425 3.47524 10.4859 2.7422C10.4409 2.69349 10.406 2.63631 10.3833 2.57399C10.3606 2.51166 10.3506 2.44544 10.3537 2.37919C10.3568 2.31293 10.3731 2.24796 10.4016 2.18807C10.4301 2.12817 10.4702 2.07454 10.5197 2.0303C10.5691 1.98606 10.6268 1.95209 10.6895 1.93038C10.7522 1.90867 10.8185 1.89965 10.8847 1.90384C10.9509 1.90803 11.0156 1.92535 11.0751 1.9548C11.1345 1.98424 11.1875 2.02521 11.2309 2.07533C11.8623 2.78179 12.2801 3.65294 12.4359 4.58751C12.5917 5.52207 12.479 6.48166 12.1109 7.3547ZM3.81656 3.85158C3.52155 4.54994 3.43107 5.31775 3.55567 6.06555C3.68026 6.81336 4.01481 7.51035 4.52031 8.07533C4.60627 8.17449 4.6498 8.30347 4.64151 8.43444C4.63322 8.56541 4.57377 8.68787 4.47599 8.77539C4.37821 8.86292 4.24994 8.90849 4.11885 8.90228C3.98777 8.89608 3.86438 8.83858 3.77531 8.7422C2.95443 7.82593 2.5005 6.63898 2.5005 5.40877C2.5005 4.17856 2.95443 2.99161 3.77531 2.07533C3.86374 1.97629 3.9879 1.91643 4.12046 1.90893C4.25303 1.90143 4.38314 1.9469 4.48219 2.03533C4.58123 2.12376 4.64108 2.24792 4.64859 2.38048C4.65609 2.51305 4.61062 2.64316 4.52219 2.7422C4.22719 3.07038 3.98873 3.44528 3.81656 3.85158ZM15.0041 5.40845C15.0071 7.37204 14.2372 9.25794 12.8609 10.6585C12.8154 10.7071 12.7606 10.7462 12.6997 10.7734C12.6389 10.8006 12.5732 10.8154 12.5066 10.8168C12.4399 10.8182 12.3737 10.8063 12.3117 10.7818C12.2497 10.7572 12.1933 10.7206 12.1457 10.6739C12.0981 10.6272 12.0603 10.5715 12.0346 10.51C12.0088 10.4485 11.9956 10.3825 11.9958 10.3159C11.9959 10.2492 12.0094 10.1832 12.0354 10.1219C12.0614 10.0605 12.0994 10.0049 12.1472 9.95846C13.3389 8.74431 14.0065 7.11098 14.0065 5.4097C14.0065 3.70843 13.3389 2.0751 12.1472 0.860955C12.054 0.766306 12.0023 0.638526 12.0033 0.505727C12.0044 0.372928 12.0582 0.245987 12.1528 0.15283C12.2475 0.0596723 12.3752 0.00792963 12.508 0.00898452C12.6408 0.0100394 12.7678 0.0638055 12.8609 0.158455C14.2372 1.55897 15.0071 3.44487 15.0041 5.40845ZM2.86094 9.9572C2.90698 10.0041 2.94334 10.0595 2.96795 10.1205C2.99255 10.1814 3.00492 10.2466 3.00434 10.3122C3.00376 10.3779 2.99024 10.4429 2.96457 10.5034C2.93889 10.5638 2.90155 10.6187 2.85469 10.6647C2.80782 10.7107 2.75235 10.7471 2.69143 10.7717C2.63051 10.7963 2.56534 10.8087 2.49964 10.8081C2.43395 10.8075 2.36901 10.794 2.30853 10.7683C2.24806 10.7427 2.19323 10.7053 2.14719 10.6585C0.771052 9.2575 8.32667e-16 7.37223 0 5.40845C9.4369e-16 3.44468 0.771052 1.55941 2.14719 0.158455C2.19272 0.109772 2.24753 0.070686 2.30839 0.0434942C2.36925 0.0163023 2.43493 0.00155392 2.50157 0.000116308C2.56821 -0.0013213 2.63447 0.0105808 2.69644 0.0351228C2.75842 0.0596649 2.81486 0.0963515 2.86245 0.143025C2.91004 0.189698 2.94782 0.245416 2.97356 0.306902C2.99931 0.368388 3.01249 0.434401 3.01235 0.501059C3.01221 0.567716 2.99874 0.633672 2.97274 0.695049C2.94674 0.756425 2.90872 0.811983 2.86094 0.858455C1.66923 2.0726 1.00159 3.70593 1.00159 5.4072C1.00159 7.10848 1.66923 8.74181 2.86094 9.95595L2.86094 9.9572Z" fill="#000000" />
                </svg>
              </div>
            </div>
            <div className="flex-1 min-w-0 flex flex-col justify-center rounded-[12px] overflow-hidden">
              <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[#000000]">{text}</p>
              <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-[rgba(0,_0,_0,_0.4)]">{text2}</p>
            </div>
          </div>
        </div>
        <div className="self-stretch flex flex-col gap-[4px] relative overflow-hidden">
          <div className="self-stretch flex flex-wrap gap-[8px] py-[8px] px-[4px] items-center rounded-[12px] overflow-hidden">
            <div className="flex-1 min-w-0 flex flex-col justify-center rounded-[12px] overflow-hidden">
              <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[#000000]">{text}</p>
            </div>
          </div>
          <div className="self-stretch flex flex-wrap gap-[8px] p-[8px] rounded-[12px] overflow-hidden">
            <div className="flex justify-center items-center overflow-hidden">
              <div className="w-[24px] h-[24px] relative bg-[rgba(0,_0,_0,_0.04)] rounded-[80px] overflow-hidden">
                <div className="absolute left-[0px] top-[0px] w-[24px] h-[24px] flex flex-col p-[4px]" aria-hidden="true" data-figma="Frame" />
              </div>
            </div>
            <div className="flex-1 min-w-0 flex flex-col justify-center rounded-[12px] overflow-hidden">
              <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[#000000]">{text}</p>
              <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-[rgba(0,_0,_0,_0.4)]">{text2}</p>
            </div>
          </div>
          <div className="self-stretch flex flex-wrap gap-[8px] p-[8px] rounded-[12px] overflow-hidden">
            <div className="flex justify-center items-center overflow-hidden">
              <div className="w-[24px] h-[24px] relative bg-[rgba(0,_0,_0,_0.04)] rounded-[80px] overflow-hidden">
                <div className="absolute left-[0px] top-[0px] w-[24px] h-[24px] flex flex-col p-[4px]" aria-hidden="true" data-figma="Frame" />
              </div>
            </div>
            <div className="flex-1 min-w-0 flex flex-col justify-center rounded-[12px] overflow-hidden">
              <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[#000000]">{text}</p>
              <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-[rgba(0,_0,_0,_0.4)]">{text2}</p>
            </div>
          </div>
          <div className="self-stretch flex flex-wrap gap-[8px] p-[8px] rounded-[12px] overflow-hidden">
            <div className="flex justify-center items-center overflow-hidden">
              <div className="w-[24px] h-[24px] relative bg-[rgba(0,_0,_0,_0.04)] rounded-[80px] overflow-hidden">
                <div className="absolute left-[0px] top-[0px] w-[24px] h-[24px] flex flex-col p-[4px]" aria-hidden="true" data-figma="Frame" />
              </div>
            </div>
            <div className="flex-1 min-w-0 flex flex-col justify-center rounded-[12px] overflow-hidden">
              <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[#000000]">{text}</p>
              <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-[rgba(0,_0,_0,_0.4)]">{text2}</p>
            </div>
          </div>
          <div className="self-stretch flex flex-wrap gap-[8px] p-[8px] rounded-[12px] overflow-hidden">
            <div className="flex justify-center items-center overflow-hidden">
              <div className="w-[24px] h-[24px] relative bg-[rgba(0,_0,_0,_0.04)] rounded-[80px] overflow-hidden">
                <div className="absolute left-[0px] top-[0px] w-[24px] h-[24px] flex flex-col p-[4px]" aria-hidden="true" data-figma="Frame" />
              </div>
            </div>
            <div className="flex-1 min-w-0 flex flex-col justify-center rounded-[12px] overflow-hidden">
              <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[#000000]">{text}</p>
              <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-[rgba(0,_0,_0,_0.4)]">{text2}</p>
            </div>
          </div>
          <div className="self-stretch flex flex-wrap gap-[8px] p-[8px] rounded-[12px] overflow-hidden">
            <div className="flex justify-center items-center overflow-hidden">
              <div className="w-[24px] h-[24px] relative bg-[rgba(0,_0,_0,_0.04)] rounded-[80px] overflow-hidden">
                <div className="absolute left-[0px] top-[0px] w-[24px] h-[24px] flex flex-col p-[4px]" aria-hidden="true" data-figma="Frame" />
              </div>
            </div>
            <div className="flex-1 min-w-0 flex flex-col justify-center rounded-[12px] overflow-hidden">
              <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[#000000]">{text}</p>
              <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-[rgba(0,_0,_0,_0.4)]">{text2}</p>
            </div>
          </div>
          <div className="absolute left-[19px] top-[79px] w-[1px] h-[186px] flex flex-col gap-[40px] items-center overflow-hidden">
            <div className="self-stretch flex-1 min-h-0 bg-[rgba(0,_0,_0,_0.1)] rounded-[80px]" aria-hidden="true" data-figma="Rectangle" />
            <div className="self-stretch flex-1 min-h-0 bg-[rgba(0,_0,_0,_0.1)] rounded-[80px]" aria-hidden="true" data-figma="Rectangle" />
            <div className="self-stretch flex-1 min-h-0 bg-[rgba(0,_0,_0,_0.1)] rounded-[80px]" aria-hidden="true" data-figma="Rectangle" />
            <div className="self-stretch flex-1 min-h-0 bg-[rgba(0,_0,_0,_0.1)] rounded-[80px]" aria-hidden="true" data-figma="Rectangle" />
          </div>
        </div>
        <div className="self-stretch flex flex-col gap-[4px] overflow-hidden">
          <div className="self-stretch flex flex-wrap gap-[8px] py-[8px] px-[4px] items-center rounded-[12px] overflow-hidden">
            <div className="flex-1 min-w-0 flex flex-col justify-center rounded-[12px] overflow-hidden">
              <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[#000000]">{text}</p>
            </div>
          </div>
          <div className="self-stretch flex flex-wrap gap-[8px] p-[8px] items-center rounded-[8px] overflow-hidden">
            <div className="flex justify-center items-center overflow-hidden">
              <div className="w-[24px] h-[24px] relative bg-[rgba(0,_0,_0,_0.04)] rounded-[80px] overflow-hidden">
                <div className="absolute left-[0px] top-[0px] w-[24px] h-[24px] flex flex-col p-[4px]" aria-hidden="true" data-figma="Frame" />
              </div>
            </div>
            <div className="flex flex-col justify-center rounded-[12px] overflow-hidden">
              <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[#000000]">{text}</p>
            </div>
          </div>
          <div className="self-stretch flex flex-wrap gap-[8px] p-[8px] items-center rounded-[8px] overflow-hidden">
            <div className="flex justify-center items-center overflow-hidden">
              <div className="w-[24px] h-[24px] relative bg-[rgba(0,_0,_0,_0.04)] rounded-[80px] overflow-hidden">
                <div className="absolute left-[0px] top-[0px] w-[24px] h-[24px] flex flex-col p-[4px]" aria-hidden="true" data-figma="Frame" />
              </div>
            </div>
            <div className="flex flex-col justify-center rounded-[12px] overflow-hidden">
              <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[#000000]">{text}</p>
            </div>
          </div>
          <div className="self-stretch flex flex-wrap gap-[8px] p-[8px] items-center rounded-[8px] overflow-hidden">
            <div className="flex justify-center items-center overflow-hidden">
              <div className="w-[24px] h-[24px] relative bg-[rgba(0,_0,_0,_0.04)] rounded-[80px] overflow-hidden">
                <div className="absolute left-[0px] top-[0px] w-[24px] h-[24px] flex flex-col p-[4px]" aria-hidden="true" data-figma="Frame" />
              </div>
            </div>
            <div className="flex flex-col justify-center rounded-[12px] overflow-hidden">
              <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[#000000]">{text}</p>
            </div>
          </div>
          <div className="self-stretch flex flex-wrap gap-[8px] p-[8px] items-center rounded-[8px] overflow-hidden">
            <div className="flex justify-center items-center overflow-hidden">
              <div className="w-[24px] h-[24px] relative bg-[rgba(0,_0,_0,_0.04)] rounded-[80px] overflow-hidden">
                <div className="absolute left-[0px] top-[0px] w-[24px] h-[24px] flex flex-col p-[4px]" aria-hidden="true" data-figma="Frame" />
              </div>
            </div>
            <div className="flex flex-col justify-center rounded-[12px] overflow-hidden">
              <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[#000000]">{text}</p>
            </div>
          </div>
          <div className="self-stretch flex flex-wrap gap-[8px] p-[8px] items-center rounded-[8px] overflow-hidden">
            <div className="flex justify-center items-center overflow-hidden">
              <div className="w-[24px] h-[24px] relative bg-[rgba(0,_0,_0,_0.04)] rounded-[80px] overflow-hidden">
                <div className="absolute left-[0px] top-[0px] w-[24px] h-[24px] flex flex-col p-[4px]" aria-hidden="true" data-figma="Frame" />
              </div>
            </div>
            <div className="flex flex-col justify-center rounded-[12px] overflow-hidden">
              <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[#000000]">{text}</p>
            </div>
          </div>
          <div className="self-stretch flex flex-wrap gap-[8px] p-[8px] items-center rounded-[8px] overflow-hidden">
            <div className="flex justify-center items-center overflow-hidden">
              <div className="w-[24px] h-[24px] relative bg-[rgba(0,_0,_0,_0.04)] rounded-[80px] overflow-hidden">
                <div className="absolute left-[0px] top-[0px] w-[24px] h-[24px] flex flex-col p-[4px]" aria-hidden="true" data-figma="Frame" />
              </div>
            </div>
            <div className="flex flex-col justify-center rounded-[12px] overflow-hidden">
              <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[#000000]">{text}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute left-[212px] top-[0px] w-[948px] h-[68px] flex gap-[312px] py-[20px] px-[28px] justify-between items-center shadow-[inset_0_0_0_1px_rgba(0,_0,_0,_0.1)] overflow-hidden">
        <div className="flex gap-[8px] items-center overflow-hidden">
          <div className="flex flex-wrap gap-[8px] items-center rounded-[8px] overflow-hidden">
            <button type="button" className="flex gap-[4px] p-[4px] justify-center items-center rounded-[12px] overflow-hidden">
              <div className="flex justify-center items-center overflow-hidden">
                <div className="w-[16px] h-[16px] relative overflow-hidden">
                  <svg className="absolute left-[2px] top-[3px] w-[3.5px] h-[10px] opacity-[0.08] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 3.5 10" preserveAspectRatio="none" fill="none">
                    <path d="M3.5 0L3.5 10L0.5 10C0.367392 10 0.240215 9.94732 0.146447 9.85355C0.0526785 9.75979 0 9.63261 0 9.5L0 0.5C0 0.367392 0.0526785 0.240215 0.146447 0.146447C0.240215 0.0526785 0.367392 -4.44089e-16 0.5 0L3.5 0Z" fill="#000000" />
                  </svg>
                  <svg className="absolute left-[1.5px] top-[2.5px] w-[13px] h-[11px] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 13 11" preserveAspectRatio="none" fill="none">
                    <path d="M12 0L1 0C0.734784 4.44089e-16 0.48043 0.105357 0.292893 0.292893C0.105357 0.48043 2.22045e-16 0.734784 0 1L0 10C2.22045e-16 10.2652 0.105357 10.5196 0.292893 10.7071C0.48043 10.8946 0.734784 11 1 11L12 11C12.2652 11 12.5196 10.8946 12.7071 10.7071C12.8946 10.5196 13 10.2652 13 10L13 1C13 0.734784 12.8946 0.48043 12.7071 0.292893C12.5196 0.105357 12.2652 8.88178e-16 12 0ZM1 7L2 7C2.13261 7 2.25979 6.94732 2.35355 6.85355C2.44732 6.75979 2.5 6.63261 2.5 6.5C2.5 6.36739 2.44732 6.24021 2.35355 6.14645C2.25979 6.05268 2.13261 6 2 6L1 6L1 5L2 5C2.13261 5 2.25979 4.94732 2.35355 4.85355C2.44732 4.75979 2.5 4.63261 2.5 4.5C2.5 4.36739 2.44732 4.24021 2.35355 4.14645C2.25979 4.05268 2.13261 4 2 4L1 4L1 3L2 3C2.13261 3 2.25979 2.94732 2.35355 2.85355C2.44732 2.75979 2.5 2.63261 2.5 2.5C2.5 2.36739 2.44732 2.24021 2.35355 2.14645C2.25979 2.05268 2.13261 2 2 2L1 2L1 1L3.5 1L3.5 10L1 10L1 7ZM12 10L4.5 10L4.5 1L12 1L12 10Z" fill="#000000" />
                  </svg>
                </div>
              </div>
            </button>
            <button type="button" className="flex gap-[4px] p-[4px] justify-center items-center rounded-[12px] overflow-hidden">
              <div className="flex justify-center items-center overflow-hidden">
                <div className="w-[16px] h-[16px] relative overflow-hidden">
                  <svg className="absolute left-[1.5px] top-[1.51px] w-[13.01px] h-[12.49px] opacity-[0.08] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 13.01 12.49" preserveAspectRatio="none" fill="none">
                    <path d="M10.0118 7.72613C9.94329 7.78633 9.89234 7.86396 9.86439 7.95079C9.83644 8.03761 9.83253 8.13039 9.85307 8.21926L10.6981 11.878C10.7204 11.9736 10.7141 12.0736 10.68 12.1656C10.6459 12.2576 10.5854 12.3376 10.5062 12.3955C10.427 12.4534 10.3325 12.4867 10.2344 12.4912C10.1364 12.4958 10.0392 12.4714 9.95494 12.4211L6.76119 10.4836C6.68359 10.4364 6.59451 10.4115 6.50369 10.4115C6.41287 10.4115 6.32379 10.4364 6.24619 10.4836L3.05244 12.4211C2.96817 12.4714 2.87097 12.4958 2.77294 12.4912C2.67491 12.4867 2.58039 12.4534 2.50116 12.3955C2.42194 12.3376 2.3615 12.2576 2.32738 12.1656C2.29327 12.0736 2.28698 11.9736 2.30932 11.878L3.15432 8.21926C3.17486 8.13039 3.17094 8.03761 3.14299 7.95079C3.11504 7.86396 3.06409 7.78633 2.99557 7.72613L0.176191 5.26676C0.100816 5.20269 0.0461373 5.11771 0.0190747 5.02256C-0.00798796 4.92741 -0.0062187 4.82638 0.0241585 4.73223C0.0545357 4.63809 0.112156 4.55508 0.189727 4.49369C0.267299 4.4323 0.361337 4.39531 0.459941 4.38738L4.17619 4.06613C4.26686 4.05806 4.3536 4.02538 4.42706 3.97163C4.50053 3.91789 4.55792 3.8451 4.59307 3.76113L6.04494 0.301132C6.08372 0.211677 6.14781 0.135511 6.22931 0.0820084C6.31082 0.0285054 6.40619 0 6.50369 0C6.60119 0 6.69656 0.0285054 6.77807 0.0820084C6.85958 0.135511 6.92366 0.211677 6.96244 0.301132L8.41432 3.76113C8.44946 3.8451 8.50685 3.91789 8.58032 3.97163C8.65378 4.02538 8.74052 4.05806 8.83119 4.06613L12.5474 4.38738C12.646 4.39531 12.7401 4.4323 12.8177 4.49369C12.8952 4.55508 12.9528 4.63809 12.9832 4.73223C13.0136 4.82638 13.0154 4.92741 12.9883 5.02256C12.9612 5.11771 12.9066 5.20269 12.8312 5.26676L10.0118 7.72613Z" fill="#000000" />
                  </svg>
                  <svg className="absolute left-[1px] top-[1px] w-[14px] h-[13.5px] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 14 13.5" preserveAspectRatio="none" fill="none">
                    <path d="M13.9531 5.0805C13.8926 4.89387 13.7785 4.72917 13.625 4.60692C13.4715 4.48467 13.2855 4.41028 13.09 4.393L9.37814 4.073L7.92314 0.613C7.84739 0.431448 7.71961 0.276367 7.5559 0.167286C7.39219 0.0582051 7.19986 2.22045e-16 7.00314 0C6.80642 0 6.61409 0.0582051 6.45038 0.167286C6.28667 0.276367 6.15889 0.431448 6.08314 0.613L4.63251 4.073L0.916264 4.39488C0.720036 4.41137 0.533044 4.48542 0.378738 4.60776C0.224431 4.7301 0.109679 4.89527 0.0488714 5.08257C-0.0119363 5.26986 -0.0160926 5.47094 0.0369239 5.66059C0.0899403 5.85024 0.197769 6.02002 0.346889 6.14863L3.16626 8.61238L2.32126 12.2711C2.27658 12.4626 2.28933 12.663 2.35792 12.8472C2.42651 13.0315 2.54789 13.1914 2.70689 13.3071C2.86588 13.4227 3.05545 13.489 3.25187 13.4975C3.4483 13.5059 3.64287 13.4564 3.81126 13.3549L6.99876 11.4174L10.1931 13.3549C10.3615 13.4564 10.5561 13.5059 10.7525 13.4975C10.949 13.489 11.1385 13.4227 11.2975 13.3071C11.4565 13.1914 11.5779 13.0315 11.6465 12.8472C11.7151 12.663 11.7278 12.4626 11.6831 12.2711L10.8388 8.60863L13.6575 6.14863C13.8066 6.01957 13.9142 5.84931 13.9668 5.65926C14.0194 5.46921 14.0147 5.26785 13.9531 5.0805ZM13.0019 5.393L10.1831 7.853C10.046 7.97233 9.9439 8.12681 9.88795 8.29982C9.83201 8.47283 9.8243 8.65781 9.86564 8.83488L10.7125 12.4999L7.52064 10.5624C7.36491 10.4675 7.18609 10.4174 7.00376 10.4174C6.82143 10.4174 6.64262 10.4675 6.48689 10.5624L3.29939 12.4999L4.14064 8.83737C4.18198 8.66031 4.17427 8.47533 4.11832 8.30232C4.06238 8.12931 3.96033 7.97483 3.82314 7.8555L1.00314 5.39675C1.00291 5.39488 1.00291 5.39299 1.00314 5.39113L4.71814 5.06988C4.89952 5.05389 5.07308 4.98868 5.22012 4.8813C5.36716 4.77391 5.48209 4.62841 5.55251 4.4605L7.00314 1.00488L8.45314 4.4605C8.52356 4.62841 8.63849 4.77391 8.78553 4.8813C8.93257 4.98868 9.10614 5.05389 9.28751 5.06988L13.0031 5.39113C13.0031 5.39113 13.0031 5.39488 13.0031 5.3955L13.0019 5.393Z" fill="#000000" />
                  </svg>
                </div>
              </div>
            </button>
          </div>
          <div className="flex flex-wrap gap-[4px] items-center rounded-[8px] overflow-hidden">
            <button type="button" className="flex gap-[4px] py-[4px] px-[12px] justify-center items-center rounded-[12px] overflow-hidden">
              <div className="flex flex-col justify-center rounded-[12px] overflow-hidden">
                <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-center text-[rgba(0,_0,_0,_0.4)]">{text}</p>
              </div>
            </button>
            <div className="flex flex-col justify-center rounded-[12px] overflow-hidden">
              <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[rgba(0,_0,_0,_0.1)]">{text}</p>
            </div>
            <button type="button" className="flex gap-[4px] py-[4px] px-[12px] justify-center items-center rounded-[12px] overflow-hidden">
              <div className="flex flex-col justify-center rounded-[12px] overflow-hidden">
                <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-center text-[#000000]">{text}</p>
              </div>
            </button>
          </div>
        </div>
        <div className="flex gap-[20px] justify-end items-center overflow-hidden">
          <div className="w-[160px] flex flex-wrap gap-[8px] py-[4px] px-[8px] items-center bg-[rgba(0,_0,_0,_0.04)] rounded-[16px] overflow-hidden">
            <div className="flex-1 min-w-0 flex flex-wrap gap-[8px] items-center rounded-[12px] overflow-hidden">
              <div className="flex justify-center items-center overflow-hidden">
                <div className="w-[16px] h-[16px] relative overflow-hidden">
                  <svg className="absolute left-[1.47px] top-[1.48px] w-[13.02px] h-[13.02px] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 13.02 13.02" preserveAspectRatio="none" fill="none">
                    <path d="M12.875 12.8812C12.7817 12.9732 12.656 13.0248 12.525 13.025C12.3922 13.0244 12.2647 12.973 12.1687 12.8812L9.46875 10.175C8.33162 11.1301 6.86965 11.6094 5.38775 11.5128C3.90585 11.4162 2.51845 10.7513 1.5149 9.65664C0.511356 8.562 -0.030855 7.1222 0.0013573 5.63751C0.0335696 4.15282 0.637717 2.73788 1.6878 1.6878C2.73788 0.637717 4.15282 0.0335696 5.63751 0.0013573C7.1222 -0.030855 8.562 0.511356 9.65664 1.5149C10.7513 2.51845 11.4162 3.90585 11.5128 5.38775C11.6094 6.86965 11.1301 8.33162 10.175 9.46875L12.875 12.1687C12.9222 12.2153 12.9598 12.2707 12.9854 12.3319C13.011 12.3931 13.0242 12.4587 13.0242 12.525C13.0242 12.5913 13.011 12.6569 12.9854 12.7181C12.9598 12.7793 12.9222 12.8347 12.875 12.8812ZM5.775 10.525C6.71446 10.525 7.63282 10.2464 8.41396 9.72448C9.19509 9.20254 9.80391 8.46069 10.1634 7.59275C10.5229 6.7248 10.617 5.76973 10.4337 4.84832C10.2504 3.92691 9.79805 3.08054 9.13376 2.41624C8.46946 1.75194 7.62309 1.29955 6.70168 1.11627C5.78027 0.932989 4.8252 1.02706 3.95725 1.38657C3.0893 1.74609 2.34746 2.35491 1.82552 3.13604C1.30358 3.91717 1.025 4.83554 1.025 5.775C1.02665 7.03427 1.52763 8.24149 2.41807 9.13193C3.30851 10.0224 4.51573 10.5233 5.775 10.525Z" fill="#000000" fillOpacity="0.2" />
                  </svg>
                </div>
              </div>
              <div className="flex flex-col justify-center rounded-[12px] overflow-hidden">
                <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[rgba(0,_0,_0,_0.2)]">{text}</p>
              </div>
            </div>
            <div className="flex flex-col py-[0px] px-[4px] justify-center bg-[rgba(0,_0,_0,_0.02)] rounded-[6px] overflow-hidden">
              <p className="m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-center text-[rgba(0,_0,_0,_0.2)]">{"⌘K"}</p>
            </div>
          </div>
          <ul className="flex flex-wrap gap-[8px] justify-end items-center rounded-[8px] overflow-hidden list-none m-0 p-0">
            {items.map((item, i) => (
              <button key={i} type="button" className="flex gap-[4px] p-[4px] justify-center items-center rounded-[12px] overflow-hidden">
                <div className="flex justify-center items-center overflow-hidden">
                  <div className="w-[16px] h-[16px] relative overflow-hidden">
                    <svg className="absolute left-[4.5px] top-[4.5px] w-[7px] h-[7px] opacity-[0.08] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 7 7" preserveAspectRatio="none" fill="none">
                      <path d="M7 3.5C7 4.19223 6.79473 4.86892 6.41015 5.4445C6.02556 6.02007 5.47893 6.46867 4.83939 6.73358C4.19985 6.99849 3.49612 7.0678 2.81719 6.93275C2.13825 6.7977 1.51461 6.46436 1.02513 5.97487C0.535644 5.48539 0.202301 4.86175 0.0672531 4.18282C-0.0677952 3.50388 0.00151649 2.80015 0.266423 2.16061C0.53133 1.52107 0.979934 0.974441 1.55551 0.589856C2.13108 0.205271 2.80777 0 3.5 0C4.42826 0 5.3185 0.368749 5.97487 1.02513C6.63125 1.6815 7 2.57174 7 3.5Z" fill="#000000" />
                    </svg>
                    <svg className="absolute left-[0.5px] top-[0.5px] w-[15px] h-[15px] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 15 15" preserveAspectRatio="none" fill="none">
                      <path d="M7 2L7 0.5C7 0.367392 7.05268 0.240215 7.14645 0.146447C7.24021 0.0526784 7.36739 1.11022e-16 7.5 0C7.63261 2.22045e-16 7.75979 0.0526784 7.85355 0.146447C7.94732 0.240215 8 0.367392 8 0.5L8 2C8 2.13261 7.94732 2.25979 7.85355 2.35355C7.75979 2.44732 7.63261 2.5 7.5 2.5C7.36739 2.5 7.24021 2.44732 7.14645 2.35355C7.05268 2.25979 7 2.13261 7 2ZM11.5 7.5C11.5 8.29113 11.2654 9.06448 10.8259 9.72228C10.3864 10.3801 9.76164 10.8928 9.03073 11.1955C8.29983 11.4983 7.49556 11.5775 6.71964 11.4231C5.94371 11.2688 5.23098 10.8878 4.67157 10.3284C4.11216 9.76902 3.7312 9.05628 3.57686 8.28036C3.42252 7.50444 3.50173 6.70017 3.80448 5.96927C4.10723 5.23836 4.61992 4.61365 5.27772 4.17412C5.93552 3.7346 6.70887 3.5 7.5 3.5C8.56051 3.50116 9.57725 3.92296 10.3271 4.67285C11.077 5.42275 11.4988 6.43949 11.5 7.5ZM10.5 7.5C10.5 6.90666 10.3241 6.32664 9.99441 5.83329C9.66476 5.33994 9.19623 4.95542 8.64805 4.72836C8.09987 4.5013 7.49667 4.44189 6.91473 4.55764C6.33279 4.6734 5.79824 4.95912 5.37868 5.37868C4.95912 5.79824 4.6734 6.33279 4.55764 6.91473C4.44189 7.49667 4.5013 8.09987 4.72836 8.64805C4.95542 9.19623 5.33994 9.66476 5.83329 9.99441C6.32664 10.3241 6.90666 10.5 7.5 10.5C8.2954 10.4992 9.05798 10.1828 9.62041 9.62041C10.1828 9.05798 10.4992 8.2954 10.5 7.5ZM3.14625 3.85375C3.24007 3.94757 3.36732 4.00028 3.5 4.00028C3.63268 4.00028 3.75993 3.94757 3.85375 3.85375C3.94757 3.75993 4.00028 3.63268 4.00028 3.5C4.00028 3.36732 3.94757 3.24007 3.85375 3.14625L2.85375 2.14625C2.75993 2.05243 2.63268 1.99972 2.5 1.99972C2.36732 1.99972 2.24007 2.05243 2.14625 2.14625C2.05243 2.24007 1.99972 2.36732 1.99972 2.5C1.99972 2.63268 2.05243 2.75993 2.14625 2.85375L3.14625 3.85375ZM3.14625 11.1462L2.14625 12.1462C2.05243 12.2401 1.99972 12.3673 1.99972 12.5C1.99972 12.6327 2.05243 12.7599 2.14625 12.8538C2.24007 12.9476 2.36732 13.0003 2.5 13.0003C2.63268 13.0003 2.75993 12.9476 2.85375 12.8538L3.85375 11.8538C3.90021 11.8073 3.93706 11.7521 3.9622 11.6914C3.98734 11.6308 4.00028 11.5657 4.00028 11.5C4.00028 11.4343 3.98734 11.3692 3.9622 11.3086C3.93706 11.2479 3.90021 11.1927 3.85375 11.1462C3.8073 11.0998 3.75214 11.0629 3.69145 11.0378C3.63075 11.0127 3.5657 10.9997 3.5 10.9997C3.4343 10.9997 3.36925 11.0127 3.30855 11.0378C3.24786 11.0629 3.19271 11.0998 3.14625 11.1462ZM11.5 4C11.5657 4.00005 11.6307 3.98716 11.6914 3.96207C11.7521 3.93697 11.8073 3.90017 11.8538 3.85375L12.8538 2.85375C12.9476 2.75993 13.0003 2.63268 13.0003 2.5C13.0003 2.36732 12.9476 2.24007 12.8538 2.14625C12.7599 2.05243 12.6327 1.99972 12.5 1.99972C12.3673 1.99972 12.2401 2.05243 12.1462 2.14625L11.1462 3.14625C11.0762 3.21618 11.0286 3.3053 11.0092 3.40235C10.9899 3.49939 10.9998 3.59998 11.0377 3.6914C11.0756 3.78281 11.1397 3.86092 11.222 3.91586C11.3043 3.9708 11.4011 4.00008 11.5 4ZM11.8538 11.1462C11.7599 11.0524 11.6327 10.9997 11.5 10.9997C11.3673 10.9997 11.2401 11.0524 11.1462 11.1462C11.0524 11.2401 10.9997 11.3673 10.9997 11.5C10.9997 11.6327 11.0524 11.7599 11.1462 11.8538L12.1462 12.8538C12.1927 12.9002 12.2479 12.9371 12.3086 12.9622C12.3692 12.9873 12.4343 13.0003 12.5 13.0003C12.5657 13.0003 12.6308 12.9873 12.6914 12.9622C12.7521 12.9371 12.8073 12.9002 12.8538 12.8538C12.9002 12.8073 12.9371 12.7521 12.9622 12.6914C12.9873 12.6308 13.0003 12.5657 13.0003 12.5C13.0003 12.4343 12.9873 12.3692 12.9622 12.3086C12.9371 12.2479 12.9002 12.1927 12.8538 12.1462L11.8538 11.1462ZM2.5 7.5C2.5 7.36739 2.44732 7.24021 2.35355 7.14645C2.25979 7.05268 2.13261 7 2 7L0.5 7C0.367392 7 0.240215 7.05268 0.146447 7.14645C0.0526784 7.24021 1.11022e-16 7.36739 0 7.5C5.55112e-17 7.63261 0.0526784 7.75979 0.146447 7.85355C0.240215 7.94732 0.367392 8 0.5 8L2 8C2.13261 8 2.25979 7.94732 2.35355 7.85355C2.44732 7.75979 2.5 7.63261 2.5 7.5ZM7.5 12.5C7.36739 12.5 7.24021 12.5527 7.14645 12.6464C7.05268 12.7402 7 12.8674 7 13L7 14.5C7 14.6326 7.05268 14.7598 7.14645 14.8536C7.24021 14.9473 7.36739 15 7.5 15C7.63261 15 7.75979 14.9473 7.85355 14.8536C7.94732 14.7598 8 14.6326 8 14.5L8 13C8 12.8674 7.94732 12.7402 7.85355 12.6464C7.75979 12.5527 7.63261 12.5 7.5 12.5ZM14.5 7L13 7C12.8674 7 12.7402 7.05268 12.6464 7.14645C12.5527 7.24021 12.5 7.36739 12.5 7.5C12.5 7.63261 12.5527 7.75979 12.6464 7.85355C12.7402 7.94732 12.8674 8 13 8L14.5 8C14.6326 8 14.7598 7.94732 14.8536 7.85355C14.9473 7.75979 15 7.63261 15 7.5C15 7.36739 14.9473 7.24021 14.8536 7.14645C14.7598 7.05268 14.6326 7 14.5 7Z" fill="#000000" />
                    </svg>
                  </div>
                </div>
              </button>
            ))}
          </ul>
        </div>
      </div>
      <div className="absolute left-[240px] top-[140px] w-[892px] h-[1086px] flex flex-wrap gap-[28px] overflow-hidden">
        <div className="flex-1 min-w-0 flex flex-col gap-[8px] p-[24px] bg-[#edeefc] rounded-[20px] overflow-hidden">
          <div className="self-stretch flex flex-col justify-center rounded-[12px] overflow-hidden">
            <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[#000000]">{text}</p>
          </div>
          <div className="self-stretch flex flex-wrap gap-[8px] justify-between items-center rounded-[8px] overflow-hidden">
            <ul className="flex overflow-hidden list-none m-0 p-0">
              {rollingNumber.map((item, i) => (
                <li key={i} className="flex flex-col overflow-hidden">
                  <div className="flex flex-col rounded-[4px] overflow-hidden">
                    <div className="w-[16px] h-[36px] relative overflow-hidden">
                      <h2 className="absolute left-[0px] top-[-252px] w-[17px] m-0 font-['Inter',system-ui,sans-serif] text-[length:24px] font-semibold leading-[36px] text-[#1c1c1c] whitespace-pre-line">{item.text}</h2>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="flex-1 min-w-0 flex flex-wrap gap-[8px] justify-end items-center rounded-[12px] overflow-hidden">
              <div className="flex flex-col justify-center rounded-[12px] overflow-hidden">
                <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-[#000000]">{text}</p>
              </div>
              <div className="flex justify-center items-center overflow-hidden">
                <div className="w-[16px] h-[16px] relative overflow-hidden">
                  <svg className="absolute left-[1.5px] top-[4px] w-[12.5px] h-[8px] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 12.5 8" preserveAspectRatio="none" fill="none">
                    <path d="M6.95488 1.60777L12.5 0L11.1198 5.6061L9.39804 3.9532L6.62069 6.84627C6.52641 6.94448 6.39615 7 6.26 7C6.12385 7 5.99359 6.94448 5.89931 6.84627L3.86 4.72199L0.860694 7.84627C0.669457 8.04547 0.35294 8.05193 0.153735 7.86069C-0.0454709 7.66946 -0.0519304 7.35294 0.139307 7.15373L3.49931 3.65373C3.59359 3.55552 3.72385 3.5 3.86 3.5C3.99615 3.5 4.12641 3.55552 4.22069 3.65373L6.26 5.77801L8.67665 3.26067L6.95488 1.60777Z" fillRule="evenodd" clipRule="evenodd" fill="#000000" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex-1 min-w-0 flex flex-col gap-[8px] p-[24px] bg-[#e6f1fd] rounded-[20px] overflow-hidden">
          <div className="self-stretch flex flex-col justify-center rounded-[12px] overflow-hidden">
            <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[#000000]">{text}</p>
          </div>
          <div className="self-stretch flex flex-wrap gap-[8px] justify-between items-center rounded-[8px] overflow-hidden">
            <ul className="flex overflow-hidden list-none m-0 p-0">
              {rollingNumber2.map((item, i) => (
                <li key={i} className="flex flex-col overflow-hidden">
                  <div className="flex flex-col rounded-[4px] overflow-hidden">
                    <div className="w-[16px] h-[36px] relative overflow-hidden">
                      <h2 className="absolute left-[0px] top-[-108px] w-[17px] m-0 font-['Inter',system-ui,sans-serif] text-[length:24px] font-semibold leading-[36px] text-[#1c1c1c] whitespace-pre-line">{item.text}</h2>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="flex-1 min-w-0 flex flex-wrap gap-[8px] justify-end items-center rounded-[12px] overflow-hidden">
              <div className="flex flex-col justify-center rounded-[12px] overflow-hidden">
                <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-[#000000]">{text}</p>
              </div>
              <div className="flex justify-center items-center overflow-hidden">
                <div className="w-[16px] h-[16px] relative overflow-hidden">
                  <svg className="absolute left-[2px] top-[3.5px] w-[12.5px] h-[8px] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 12.5 8" preserveAspectRatio="none" fill="none">
                    <path d="M12.3463 0.139307C12.5455 0.330544 12.5519 0.647061 12.3607 0.846267L9.00069 4.34627C8.90641 4.44448 8.77615 4.5 8.64 4.5C8.50385 4.5 8.37359 4.44448 8.27931 4.34627L6.24 2.22199L3.82335 4.73933L5.54513 6.39223L0 8L1.38019 2.3939L3.10197 4.0468L5.87931 1.15373C5.97359 1.05552 6.10385 1 6.24 1C6.37615 1 6.50641 1.05552 6.60069 1.15373L8.64 3.27801L11.6393 0.153735C11.8305 -0.0454709 12.1471 -0.0519304 12.3463 0.139307Z" fillRule="evenodd" clipRule="evenodd" fill="#000000" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex-1 min-w-0 flex flex-col gap-[8px] p-[24px] bg-[#edeefc] rounded-[20px] overflow-hidden">
          <div className="self-stretch flex flex-col justify-center rounded-[12px] overflow-hidden">
            <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[#000000]">{text}</p>
          </div>
          <div className="self-stretch flex flex-wrap gap-[8px] justify-between items-center rounded-[8px] overflow-hidden">
            <ul className="flex overflow-hidden list-none m-0 p-0">
              {rollingNumber3.map((item, i) => (
                <li key={i} className="flex flex-col overflow-hidden">
                  <div className="flex flex-col rounded-[4px] overflow-hidden">
                    <div className="w-[16px] h-[36px] relative overflow-hidden">
                      <h2 className="absolute left-[0px] top-[-36px] w-[17px] m-0 font-['Inter',system-ui,sans-serif] text-[length:24px] font-semibold leading-[36px] text-[#1c1c1c] whitespace-pre-line">{item.phone}</h2>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="flex-1 min-w-0 flex flex-wrap gap-[8px] justify-end items-center rounded-[12px] overflow-hidden">
              <div className="flex flex-col justify-center rounded-[12px] overflow-hidden">
                <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-[#000000]">{text}</p>
              </div>
              <div className="flex justify-center items-center overflow-hidden">
                <div className="w-[16px] h-[16px] relative overflow-hidden">
                  <svg className="absolute left-[1.5px] top-[4px] w-[12.5px] h-[8px] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 12.5 8" preserveAspectRatio="none" fill="none">
                    <path d="M6.95488 1.60777L12.5 0L11.1198 5.6061L9.39804 3.9532L6.62069 6.84627C6.52641 6.94448 6.39615 7 6.26 7C6.12385 7 5.99359 6.94448 5.89931 6.84627L3.86 4.72199L0.860694 7.84627C0.669457 8.04547 0.35294 8.05193 0.153735 7.86069C-0.0454709 7.66946 -0.0519304 7.35294 0.139307 7.15373L3.49931 3.65373C3.59359 3.55552 3.72385 3.5 3.86 3.5C3.99615 3.5 4.12641 3.55552 4.22069 3.65373L6.26 5.77801L8.67665 3.26067L6.95488 1.60777Z" fillRule="evenodd" clipRule="evenodd" fill="#000000" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex-1 min-w-0 flex flex-col gap-[8px] p-[24px] bg-[#e6f1fd] rounded-[20px] overflow-hidden">
          <div className="self-stretch flex flex-col justify-center rounded-[12px] overflow-hidden">
            <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[#000000]">{text}</p>
          </div>
          <div className="self-stretch flex flex-wrap gap-[8px] justify-between items-center rounded-[8px] overflow-hidden">
            <ul className="flex overflow-hidden list-none m-0 p-0">
              {rollingNumber4.map((item, i) => (
                <li key={i} className="flex flex-col overflow-hidden">
                  <div className="flex flex-col rounded-[4px] overflow-hidden">
                    <div className="w-[16px] h-[36px] relative overflow-hidden">
                      <h2 className="absolute left-[0px] top-[-72px] w-[17px] m-0 font-['Inter',system-ui,sans-serif] text-[length:24px] font-semibold leading-[36px] text-[#1c1c1c] whitespace-pre-line">{item.text}</h2>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="flex-1 min-w-0 flex flex-wrap gap-[8px] justify-end items-center rounded-[12px] overflow-hidden">
              <div className="flex flex-col justify-center rounded-[12px] overflow-hidden">
                <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-[#000000]">{text}</p>
              </div>
              <div className="flex justify-center items-center overflow-hidden">
                <div className="w-[16px] h-[16px] relative overflow-hidden">
                  <svg className="absolute left-[1.5px] top-[4px] w-[12.5px] h-[8px] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 12.5 8" preserveAspectRatio="none" fill="none">
                    <path d="M6.95488 1.60777L12.5 0L11.1198 5.6061L9.39804 3.9532L6.62069 6.84627C6.52641 6.94448 6.39615 7 6.26 7C6.12385 7 5.99359 6.94448 5.89931 6.84627L3.86 4.72199L0.860694 7.84627C0.669457 8.04547 0.35294 8.05193 0.153735 7.86069C-0.0454709 7.66946 -0.0519304 7.35294 0.139307 7.15373L3.49931 3.65373C3.59359 3.55552 3.72385 3.5 3.86 3.5C3.99615 3.5 4.12641 3.55552 4.22069 3.65373L6.26 5.77801L8.67665 3.26067L6.95488 1.60777Z" fillRule="evenodd" clipRule="evenodd" fill="#000000" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex-1 min-w-0 h-[330px] flex flex-col gap-[16px] p-[24px] bg-[#f9f9fa] rounded-[20px] overflow-hidden">
          <div className="self-stretch flex flex-wrap gap-[16px] items-center rounded-[8px] overflow-hidden">
            <div className="flex flex-col gap-[4px] items-center overflow-hidden">
              <div className="flex flex-col justify-center rounded-[12px] overflow-hidden">
                <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-semibold leading-[20px] text-[#000000]">{text}</p>
              </div>
            </div>
            <div className="flex flex-col gap-[4px] items-center opacity-[0.4] overflow-hidden">
              <div className="flex flex-col justify-center rounded-[12px] overflow-hidden">
                <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[#000000]">{text}</p>
              </div>
            </div>
            <div className="flex flex-col gap-[4px] items-center opacity-[0.4] overflow-hidden">
              <div className="flex flex-col justify-center rounded-[12px] overflow-hidden">
                <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[#000000]">{text}</p>
              </div>
            </div>
            <div className="flex flex-col justify-center rounded-[12px] overflow-hidden">
              <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-normal leading-[20px] text-[rgba(0,_0,_0,_0.2)]">{text}</p>
            </div>
            <div className="flex pt-[2px] pr-[8px] pb-[2px] pl-[4px] items-center rounded-[8px] overflow-hidden">
              <div className="w-[12px] h-[12px] relative overflow-hidden">
                <svg className="absolute left-[3.75px] top-[3.75px] w-[4.5px] h-[4.5px] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 4.5 4.5" preserveAspectRatio="none" fill="none">
                  <path d="M4.5 2.25C4.5 3.49264 3.49264 4.5 2.25 4.5C1.00736 4.5 0 3.49264 0 2.25C0 1.00736 1.00736 0 2.25 0C3.49264 0 4.5 1.00736 4.5 2.25Z" fill="#000000" />
                </svg>
              </div>
              <span className="m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-[#000000]">{"This year"}</span>
            </div>
            <div className="flex pt-[2px] pr-[8px] pb-[2px] pl-[4px] items-center rounded-[8px] overflow-hidden">
              <div className="w-[12px] h-[12px] relative overflow-hidden">
                <svg className="absolute left-[3.75px] top-[3.75px] w-[4.5px] h-[4.5px] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 4.5 4.5" preserveAspectRatio="none" fill="none">
                  <path d="M4.5 2.25C4.5 3.49264 3.49264 4.5 2.25 4.5C1.00736 4.5 0 3.49264 0 2.25C0 1.00736 1.00736 0 2.25 0C3.49264 0 4.5 1.00736 4.5 2.25Z" fill="#000000" />
                </svg>
              </div>
              <span className="m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-[#000000]">{"Last year"}</span>
            </div>
          </div>
          <div className="self-stretch flex-1 min-h-0 flex gap-[16px] overflow-hidden">
            <div className="self-stretch flex flex-col justify-between items-end overflow-hidden">
              {leftText.map((item, i) => (
                <p key={i} className="self-stretch flex-1 min-h-0 m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-right text-[rgba(0,_0,_0,_0.4)]">{item}</p>
              ))}
            </div>
            <div className="flex-1 min-w-0 self-stretch flex flex-col relative overflow-hidden">
              <div className="self-stretch flex-1 min-h-0 flex flex-col gap-[8px] pt-[16px] pr-[0px] pb-[28px] pl-[0px] justify-between" data-figma="Horizontal Line" />
              <div className="absolute left-[0px] top-[0px] w-[575px] h-[246px] overflow-hidden">
                <div className="absolute left-[0px] top-[0px] w-[575px] h-[246px] overflow-hidden">
                  <svg className="absolute left-[0px] top-[24.6px] w-[575px] h-[160.92px] block overflow-visible" aria-hidden="true" data-figma="Line 2" viewBox="0 0 575 160.92" preserveAspectRatio="none" fill="none">
                    <path d="M-0.388805 160.611C-0.562429 160.825 -0.529104 161.14 -0.314373 161.314C-0.0996423 161.487 0.215181 161.454 0.388805 161.239L0 160.925L-0.388805 160.611ZM91.1775 110.375L91.221 109.877L91.2105 109.876L91.2001 109.876L91.1775 110.375ZM575.226 0.446128C575.472 0.321441 575.571 0.0206243 575.446 -0.225765C575.321 -0.472155 575.021 -0.570815 574.774 -0.446128L575 0L575.226 0.446128ZM506.782 32.9132L506.826 33.4113L506.782 32.9132ZM514.069 30.8345L514.295 31.2807L514.069 30.8345ZM441.95 52.3622L442.437 52.4772L441.95 52.3622ZM459.67 37.0373L459.714 37.5354L459.67 37.0373ZM404.528 111.845L404.709 111.378L404.528 111.845ZM431.216 97.7936L430.729 97.6786L431.216 97.7936ZM355.866 109.555L355.453 109.273L355.866 109.555ZM379.602 102.19L379.782 101.724L379.602 102.19ZM252.568 137.442L252.119 137.661L252.568 137.442ZM268.829 148.601L268.872 148.102L268.829 148.601ZM204.376 66.284L204.685 66.6766L204.376 66.284ZM219.555 69.7529L220.005 69.5337L219.555 69.7529ZM134.846 114.19L134.89 113.692L134.846 114.19ZM148.971 109.971L148.661 109.578L148.971 109.971ZM314.19 152.506L314.147 153.004L314.19 152.506ZM332.417 143.865L332.83 144.147L332.417 143.865ZM36.2917 116.041L35.9029 115.726L36.2917 116.041ZM52.748 108.636L52.7254 109.136L52.748 108.636ZM0.993667 160.491C1.16729 160.277 1.13397 159.962 0.919236 159.788C0.704504 159.615 0.389681 159.648 0.216057 159.863L0.604862 160.177L0.993667 160.491ZM2.63551 156.87C2.46188 157.085 2.49521 157.4 2.70994 157.573C2.92467 157.747 3.23949 157.714 3.41312 157.499L3.02431 157.185L2.63551 156.87ZM4.62284 156.003C4.79646 155.788 4.76314 155.473 4.54841 155.3C4.33368 155.126 4.01885 155.159 3.84523 155.374L4.23403 155.689L4.62284 156.003ZM6.26468 152.382C6.09105 152.597 6.12438 152.911 6.33911 153.085C6.55384 153.259 6.86866 153.225 7.04229 153.011L6.65348 152.696L6.26468 152.382ZM8.25201 151.514C8.42564 151.3 8.39231 150.985 8.17758 150.811C7.96285 150.638 7.64803 150.671 7.4744 150.886L7.86321 151.2L8.25201 151.514ZM9.89385 147.893C9.72023 148.108 9.75355 148.423 9.96828 148.597C10.183 148.77 10.4978 148.737 10.6715 148.522L10.2827 148.208L9.89385 147.893ZM11.8812 147.026C12.0548 146.811 12.0215 146.496 11.8068 146.323C11.592 146.149 11.2772 146.183 11.1036 146.397L11.4924 146.712L11.8812 147.026ZM13.523 143.405C13.3494 143.62 13.3827 143.935 13.5975 144.108C13.8122 144.282 14.127 144.248 14.3006 144.034L13.9118 143.719L13.523 143.405ZM15.5104 142.538C15.684 142.323 15.6507 142.008 15.4359 141.834C15.2212 141.661 14.9064 141.694 14.7327 141.909L15.1216 142.223L15.5104 142.538ZM17.1522 138.917C16.9786 139.131 17.0119 139.446 17.2266 139.62C17.4414 139.793 17.7562 139.76 17.9298 139.545L17.541 139.231L17.1522 138.917ZM19.1395 138.049C19.3132 137.834 19.2798 137.52 19.0651 137.346C18.8504 137.172 18.5355 137.206 18.3619 137.42L18.7507 137.735L19.1395 138.049ZM20.7814 134.428C20.6077 134.643 20.6411 134.958 20.8558 135.131C21.0705 135.305 21.3854 135.272 21.559 135.057L21.1702 134.743L20.7814 134.428ZM22.7687 133.561C22.9423 133.346 22.909 133.031 22.6943 132.858C22.4795 132.684 22.1647 132.717 21.9911 132.932L22.3799 133.246L22.7687 133.561ZM24.4105 129.94C24.2369 130.154 24.2702 130.469 24.485 130.643C24.6997 130.817 25.0145 130.783 25.1882 130.568L24.7993 130.254L24.4105 129.94ZM26.3979 129.072C26.5715 128.858 26.5382 128.543 26.3234 128.369C26.1087 128.196 25.7939 128.229 25.6203 128.444L26.0091 128.758L26.3979 129.072ZM28.0397 125.451C27.8661 125.666 27.8994 125.981 28.1141 126.154C28.3289 126.328 28.6437 126.295 28.8173 126.08L28.4285 125.766L28.0397 125.451ZM30.027 124.584C30.2007 124.369 30.1673 124.054 29.9526 123.881C29.7379 123.707 29.4231 123.74 29.2494 123.955L29.6382 124.27L30.027 124.584ZM31.6689 120.963C31.4953 121.178 31.5286 121.492 31.7433 121.666C31.958 121.84 32.2729 121.806 32.4465 121.592L32.0577 121.277L31.6689 120.963ZM33.6562 120.095C33.8298 119.881 33.7965 119.566 33.5818 119.392C33.3671 119.219 33.0522 119.252 32.8786 119.467L33.2674 119.781L33.6562 120.095ZM35.2981 116.474C35.1244 116.689 35.1578 117.004 35.3725 117.178C35.5872 117.351 35.902 117.318 36.0757 117.103L35.6869 116.789L35.2981 116.474ZM37.3385 115.583C37.523 115.378 37.5061 115.062 37.3006 114.877C37.0952 114.693 36.7791 114.71 36.5945 114.915L36.9665 115.249L37.3385 115.583ZM39.7526 112.061C39.5296 112.224 39.4808 112.537 39.6437 112.76C39.8065 112.983 40.1193 113.031 40.3424 112.869L40.0475 112.465L39.7526 112.061ZM42.0394 111.76C42.2781 111.621 42.3591 111.315 42.2203 111.076C42.0815 110.837 41.7754 110.756 41.5367 110.895L41.7881 111.327L42.0394 111.76ZM45.4184 109.149C45.1562 109.235 45.0138 109.518 45.1003 109.78C45.1869 110.042 45.4697 110.185 45.7319 110.098L45.5751 109.623L45.4184 109.149ZM47.6874 109.564C47.9571 109.505 48.1281 109.238 48.0693 108.969C48.0104 108.699 47.7439 108.528 47.4742 108.587L47.5808 109.075L47.6874 109.564ZM51.7047 108.116C51.4286 108.118 51.2062 108.343 51.208 108.619C51.2099 108.896 51.4353 109.118 51.7114 109.116L51.708 108.616L51.7047 108.116ZM53.7929 109.184C54.0687 109.196 54.3025 108.983 54.315 108.707C54.3275 108.431 54.1139 108.197 53.8381 108.185L53.8155 108.684L53.7929 109.184ZM58.108 108.378C57.8322 108.366 57.5984 108.579 57.5859 108.855C57.5735 109.131 57.787 109.365 58.0628 109.377L58.0854 108.878L58.108 108.378ZM60.1978 109.474C60.4737 109.486 60.7074 109.273 60.7199 108.997C60.7324 108.721 60.5189 108.487 60.243 108.475L60.2204 108.974L60.1978 109.474ZM64.5129 108.668C64.2371 108.656 64.0033 108.869 63.9908 109.145C63.9784 109.421 64.1919 109.654 64.4677 109.667L64.4903 109.167L64.5129 108.668ZM66.6027 109.764C66.8786 109.776 67.1123 109.563 67.1248 109.287C67.1373 109.011 66.9238 108.777 66.6479 108.765L66.6253 109.264L66.6027 109.764ZM70.9178 108.958C70.642 108.945 70.4082 109.159 70.3958 109.435C70.3833 109.711 70.5968 109.944 70.8726 109.957L70.8952 109.457L70.9178 108.958ZM73.0076 110.053C73.2835 110.066 73.5172 109.852 73.5297 109.577C73.5422 109.301 73.3287 109.067 73.0528 109.054L73.0302 109.554L73.0076 110.053ZM77.3228 109.248C77.0469 109.235 76.8131 109.449 76.8007 109.725C76.7882 110 77.0017 110.234 77.2775 110.247L77.3001 109.747L77.3228 109.248ZM79.4125 110.343C79.6884 110.356 79.9221 110.142 79.9346 109.866C79.9471 109.59 79.7336 109.357 79.4577 109.344L79.4351 109.844L79.4125 110.343ZM83.7277 109.537C83.4518 109.525 83.2181 109.738 83.2056 110.014C83.1931 110.29 83.4066 110.524 83.6825 110.536L83.7051 110.037L83.7277 109.537ZM85.8174 110.633C86.0933 110.646 86.327 110.432 86.3395 110.156C86.352 109.88 86.1385 109.647 85.8626 109.634L85.84 110.134L85.8174 110.633ZM90.1326 109.827C89.8567 109.815 89.623 110.028 89.6105 110.304C89.598 110.58 89.8115 110.814 90.0874 110.826L90.11 110.327L90.1326 109.827ZM92.1737 110.964C92.4488 110.988 92.6913 110.785 92.7153 110.509C92.7393 110.234 92.5358 109.992 92.2607 109.968L92.2172 110.466L92.1737 110.964ZM96.4197 110.331C96.1446 110.307 95.9021 110.511 95.878 110.786C95.854 111.061 96.0575 111.303 96.3326 111.327L96.3761 110.829L96.4197 110.331ZM98.4121 111.509C98.6872 111.533 98.9297 111.329 98.9537 111.054C98.9778 110.779 98.7742 110.537 98.4991 110.513L98.4556 111.011L98.4121 111.509ZM102.658 110.876C102.383 110.852 102.141 111.056 102.116 111.331C102.092 111.606 102.296 111.848 102.571 111.872L102.615 111.374L102.658 110.876ZM104.651 112.054C104.926 112.078 105.168 111.874 105.192 111.599C105.216 111.324 105.013 111.082 104.738 111.058L104.694 111.556L104.651 112.054ZM108.897 111.421C108.621 111.397 108.379 111.601 108.355 111.876C108.331 112.151 108.534 112.393 108.81 112.417L108.853 111.919L108.897 111.421ZM110.889 112.599C111.164 112.623 111.407 112.419 111.431 112.144C111.455 111.869 111.251 111.627 110.976 111.603L110.932 112.101L110.889 112.599ZM115.135 111.966C114.86 111.942 114.617 112.146 114.593 112.421C114.569 112.696 114.773 112.938 115.048 112.962L115.091 112.464L115.135 111.966ZM117.127 113.144C117.403 113.168 117.645 112.964 117.669 112.689C117.693 112.414 117.49 112.172 117.214 112.148L117.171 112.646L117.127 113.144ZM121.373 112.511C121.098 112.487 120.856 112.691 120.832 112.966C120.808 113.241 121.011 113.483 121.286 113.507L121.33 113.009L121.373 112.511ZM123.366 113.689C123.641 113.713 123.883 113.509 123.907 113.234C123.931 112.959 123.728 112.717 123.453 112.693L123.409 113.191L123.366 113.689ZM127.612 113.056C127.337 113.032 127.094 113.236 127.07 113.511C127.046 113.786 127.25 114.028 127.525 114.052L127.568 113.554L127.612 113.056ZM129.604 114.234C129.879 114.258 130.122 114.054 130.146 113.779C130.17 113.504 129.966 113.262 129.691 113.238L129.648 113.736L129.604 114.234ZM133.85 113.601C133.575 113.577 133.333 113.781 133.309 114.056C133.285 114.331 133.488 114.573 133.763 114.597L133.807 114.099L133.85 113.601ZM135.661 114.745C135.937 114.757 136.17 114.544 136.183 114.268C136.195 113.992 135.982 113.758 135.706 113.746L135.683 114.245L135.661 114.745ZM138.971 113.62C138.696 113.653 138.502 113.903 138.535 114.177C138.569 114.451 138.819 114.646 139.093 114.612L139.032 114.116L138.971 113.62ZM140.788 114.331C141.059 114.274 141.232 114.009 141.175 113.739C141.119 113.469 140.854 113.295 140.583 113.352L140.686 113.841L140.788 114.331ZM143.714 112.417C143.457 112.518 143.33 112.808 143.431 113.065C143.532 113.322 143.822 113.449 144.079 113.348L143.897 112.882L143.714 112.417ZM145.652 112.653C145.899 112.531 146.001 112.231 145.879 111.983C145.757 111.736 145.457 111.634 145.209 111.756L145.43 112.205L145.652 112.653ZM148.008 110.071C147.785 110.233 147.734 110.545 147.896 110.769C148.058 110.993 148.37 111.043 148.594 110.882L148.301 110.476L148.008 110.071ZM150.05 109.757C150.266 109.586 150.304 109.271 150.133 109.055C149.962 108.838 149.647 108.801 149.43 108.972L149.74 109.364L150.05 109.757ZM152.509 106.545C152.292 106.715 152.255 107.03 152.425 107.247C152.596 107.464 152.911 107.501 153.128 107.33L152.818 106.937L152.509 106.545ZM154.667 106.116C154.884 105.945 154.921 105.631 154.75 105.414C154.579 105.197 154.264 105.16 154.048 105.331L154.357 105.724L154.667 106.116ZM157.126 102.904C156.909 103.075 156.872 103.389 157.043 103.606C157.214 103.823 157.528 103.86 157.745 103.689L157.435 103.297L157.126 102.904ZM159.284 102.476C159.501 102.305 159.538 101.99 159.367 101.773C159.196 101.557 158.881 101.519 158.665 101.69L158.974 102.083L159.284 102.476ZM161.743 99.2633C161.526 99.4343 161.489 99.7487 161.66 99.9656C161.831 100.182 162.145 100.22 162.362 100.049L162.052 99.656L161.743 99.2633ZM163.901 98.8351C164.118 98.6641 164.155 98.3497 163.984 98.1329C163.813 97.916 163.499 97.8788 163.282 98.0498L163.591 98.4424L163.901 98.8351ZM166.36 95.6228C166.143 95.7937 166.106 96.1081 166.277 96.325C166.448 96.5418 166.762 96.579 166.979 96.408L166.669 96.0154L166.36 95.6228ZM168.518 95.1945C168.735 95.0235 168.772 94.7091 168.601 94.4923C168.43 94.2754 168.116 94.2383 167.899 94.4092L168.208 94.8019L168.518 95.1945ZM170.977 91.9822C170.76 92.1532 170.723 92.4676 170.894 92.6844C171.065 92.9012 171.379 92.9384 171.596 92.7674L171.286 92.3748L170.977 91.9822ZM173.135 91.5539C173.352 91.3829 173.389 91.0685 173.218 90.8517C173.047 90.6348 172.733 90.5977 172.516 90.7687L172.825 91.1613L173.135 91.5539ZM175.594 88.3416C175.377 88.5126 175.34 88.827 175.511 89.0438C175.682 89.2607 175.996 89.2978 176.213 89.1269L175.904 88.7342L175.594 88.3416ZM177.752 87.9133C177.969 87.7423 178.006 87.428 177.835 87.2111C177.664 86.9943 177.35 86.9571 177.133 87.1281L177.443 87.5207L177.752 87.9133ZM180.211 84.701C179.994 84.872 179.957 85.1864 180.128 85.4032C180.299 85.6201 180.613 85.6572 180.83 85.4863L180.521 85.0936L180.211 84.701ZM182.369 84.2728C182.586 84.1018 182.623 83.7874 182.452 83.5705C182.281 83.3537 181.967 83.3165 181.75 83.4875L182.06 83.8801L182.369 84.2728ZM184.828 81.0604C184.611 81.2314 184.574 81.5458 184.745 81.7626C184.916 81.9795 185.23 82.0167 185.447 81.8457L185.138 81.4531L184.828 81.0604ZM186.986 80.6322C187.203 80.4612 187.24 80.1468 187.069 79.9299C186.898 79.7131 186.584 79.6759 186.367 79.8469L186.677 80.2395L186.986 80.6322ZM189.445 77.4199C189.228 77.5908 189.191 77.9052 189.362 78.1221C189.533 78.3389 189.848 78.3761 190.064 78.2051L189.755 77.8125L189.445 77.4199ZM191.603 76.9916C191.82 76.8206 191.857 76.5062 191.686 76.2894C191.515 76.0725 191.201 76.0353 190.984 76.2063L191.294 76.599L191.603 76.9916ZM194.062 73.7793C193.845 73.9503 193.808 74.2646 193.979 74.4815C194.15 74.6983 194.465 74.7355 194.681 74.5645L194.372 74.1719L194.062 73.7793ZM196.221 73.351C196.437 73.18 196.475 72.8656 196.304 72.6488C196.133 72.4319 195.818 72.3948 195.601 72.5658L195.911 72.9584L196.221 73.351ZM198.679 70.1387C198.463 70.3097 198.425 70.6241 198.596 70.8409C198.767 71.0577 199.082 71.0949 199.299 70.924L198.989 70.5313L198.679 70.1387ZM200.838 69.7104C201.054 69.5394 201.092 69.2251 200.921 69.0082C200.75 68.7914 200.435 68.7542 200.218 68.9252L200.528 69.3178L200.838 69.7104ZM203.296 66.4981C203.08 66.6691 203.042 66.9835 203.213 67.2003C203.384 67.4172 203.699 67.4544 203.916 67.2834L203.606 66.8907L203.296 66.4981ZM205.454 66.1288C205.686 65.9796 205.753 65.6703 205.604 65.4379C205.455 65.2055 205.146 65.138 204.914 65.2872L205.184 65.708L205.454 66.1288ZM208.77 63.7862C208.498 63.8331 208.316 64.0917 208.363 64.3638C208.41 64.636 208.668 64.8185 208.94 64.7716L208.855 64.2789L208.77 63.7862ZM210.817 64.6379C211.093 64.6457 211.323 64.4282 211.33 64.1521C211.338 63.8761 211.121 63.646 210.845 63.6383L210.831 64.1381L210.817 64.6379ZM214.878 64.5599C214.626 64.447 214.33 64.5597 214.217 64.8117C214.104 65.0637 214.217 65.3595 214.469 65.4725L214.673 65.0162L214.878 64.5599ZM216.101 66.4079C216.325 66.5683 216.638 66.5162 216.798 66.2915C216.958 66.0667 216.906 65.7545 216.682 65.594L216.391 66.0009L216.101 66.4079ZM219.504 68.6214C219.359 68.3861 219.051 68.3125 218.816 68.4571C218.581 68.6016 218.507 68.9096 218.652 69.1448L219.078 68.8831L219.504 68.6214ZM219.529 70.8399C219.65 71.0881 219.95 71.1911 220.198 71.0701C220.446 70.949 220.549 70.6497 220.428 70.4015L219.979 70.6207L219.529 70.8399ZM222.121 73.8727C222 73.6245 221.701 73.5215 221.452 73.6425C221.204 73.7636 221.101 74.0629 221.222 74.3111L221.672 74.0919L222.121 73.8727ZM222.069 76.0467C222.19 76.2949 222.489 76.398 222.737 76.2769C222.985 76.1559 223.088 75.8565 222.967 75.6083L222.518 75.8275L222.069 76.0467ZM224.66 79.0795C224.539 78.8313 224.24 78.7283 223.992 78.8493C223.744 78.9704 223.641 79.2697 223.762 79.5179L224.211 79.2987L224.66 79.0795ZM224.608 81.2535C224.729 81.5017 225.028 81.6048 225.277 81.4837C225.525 81.3627 225.628 81.0633 225.507 80.8151L225.057 81.0343L224.608 81.2535ZM227.2 84.2864C227.079 84.0382 226.779 83.9351 226.531 84.0561C226.283 84.1772 226.18 84.4765 226.301 84.7247L226.75 84.5055L227.2 84.2864ZM227.148 86.4603C227.269 86.7085 227.568 86.8116 227.816 86.6906C228.064 86.5695 228.167 86.2702 228.046 86.022L227.597 86.2411L227.148 86.4603ZM229.739 89.4932C229.618 89.245 229.319 89.1419 229.071 89.263C228.823 89.384 228.72 89.6833 228.841 89.9315L229.29 89.7124L229.739 89.4932ZM229.687 91.6672C229.808 91.9154 230.107 92.0184 230.356 91.8974C230.604 91.7763 230.707 91.477 230.586 91.2288L230.136 91.448L229.687 91.6672ZM232.279 94.7C232.158 94.4518 231.858 94.3487 231.61 94.4698C231.362 94.5908 231.259 94.8902 231.38 95.1384L231.829 94.9192L232.279 94.7ZM232.227 96.874C232.348 97.1222 232.647 97.2252 232.895 97.1042C233.143 96.9831 233.246 96.6838 233.125 96.4356L232.676 96.6548L232.227 96.874ZM234.818 99.9068C234.697 99.6586 234.398 99.5556 234.15 99.6766C233.902 99.7977 233.798 100.097 233.92 100.345L234.369 100.126L234.818 99.9068ZM234.766 102.081C234.887 102.329 235.186 102.432 235.435 102.311C235.683 102.19 235.786 101.891 235.665 101.642L235.215 101.862L234.766 102.081ZM237.358 105.114C237.237 104.865 236.937 104.762 236.689 104.883C236.441 105.004 236.338 105.304 236.459 105.552L236.908 105.333L237.358 105.114ZM237.305 107.288C237.427 107.536 237.726 107.639 237.974 107.518C238.222 107.397 238.325 107.097 238.204 106.849L237.755 107.068L237.305 107.288ZM239.897 110.32C239.776 110.072 239.477 109.969 239.229 110.09C238.98 110.211 238.877 110.511 238.998 110.759L239.448 110.54L239.897 110.32ZM239.845 112.494C239.966 112.743 240.265 112.846 240.514 112.725C240.762 112.604 240.865 112.304 240.744 112.056L240.294 112.275L239.845 112.494ZM242.437 115.527C242.316 115.279 242.016 115.176 241.768 115.297C241.52 115.418 241.417 115.717 241.538 115.966L241.987 115.746L242.437 115.527ZM242.384 117.701C242.505 117.949 242.805 118.053 243.053 117.931C243.301 117.81 243.404 117.511 243.283 117.263L242.834 117.482L242.384 117.701ZM244.976 120.734C244.855 120.486 244.556 120.383 244.308 120.504C244.059 120.625 243.956 120.924 244.077 121.172L244.527 120.953L244.976 120.734ZM244.924 122.908C245.045 123.156 245.344 123.259 245.592 123.138C245.841 123.017 245.944 122.718 245.823 122.47L245.373 122.689L244.924 122.908ZM247.516 125.941C247.395 125.693 247.095 125.59 246.847 125.711C246.599 125.832 246.496 126.131 246.617 126.379L247.066 126.16L247.516 125.941ZM247.463 128.115C247.584 128.363 247.884 128.466 248.132 128.345C248.38 128.224 248.483 127.925 248.362 127.677L247.913 127.896L247.463 128.115ZM250.055 131.148C249.934 130.9 249.635 130.796 249.387 130.918C249.138 131.039 249.035 131.338 249.156 131.586L249.606 131.367L250.055 131.148ZM250.003 133.322C250.124 133.57 250.423 133.673 250.671 133.552C250.92 133.431 251.023 133.132 250.902 132.883L250.452 133.103L250.003 133.322ZM252.595 136.355C252.474 136.106 252.174 136.003 251.926 136.124C251.678 136.245 251.575 136.545 251.696 136.793L252.145 136.574L252.595 136.355ZM252.664 138.701C252.799 138.942 253.104 139.028 253.344 138.893C253.585 138.758 253.671 138.453 253.536 138.212L253.1 138.457L252.664 138.701ZM256.147 141.826C255.96 141.622 255.644 141.608 255.44 141.794C255.236 141.98 255.222 142.297 255.408 142.501L255.778 142.163L256.147 141.826ZM257.088 144.14C257.297 144.321 257.613 144.299 257.794 144.091C257.975 143.883 257.953 143.567 257.745 143.386L257.417 143.763L257.088 144.14ZM261.421 145.908C261.177 145.779 260.874 145.872 260.745 146.116C260.616 146.36 260.709 146.663 260.953 146.792L261.187 146.35L261.421 145.908ZM263.087 147.77C263.344 147.871 263.634 147.744 263.735 147.486C263.835 147.229 263.708 146.939 263.451 146.839L263.269 147.304L263.087 147.77ZM267.762 147.975C267.488 147.935 267.235 148.125 267.196 148.398C267.156 148.672 267.346 148.925 267.619 148.965L267.691 148.47L267.762 147.975ZM269.731 149.18C270.006 149.204 270.248 149 270.272 148.725C270.296 148.45 270.092 148.207 269.817 148.184L269.774 148.682L269.731 149.18ZM273.597 148.509C273.322 148.486 273.079 148.689 273.056 148.965C273.032 149.24 273.236 149.482 273.511 149.506L273.554 149.007L273.597 148.509ZM275.401 149.668C275.676 149.692 275.918 149.488 275.942 149.213C275.966 148.938 275.762 148.696 275.487 148.672L275.444 149.17L275.401 149.668ZM279.267 148.997C278.992 148.974 278.75 149.178 278.726 149.453C278.702 149.728 278.906 149.97 279.181 149.994L279.224 149.496L279.267 148.997ZM281.071 150.156C281.346 150.18 281.589 149.976 281.612 149.701C281.636 149.426 281.432 149.184 281.157 149.16L281.114 149.658L281.071 150.156ZM284.937 149.486C284.662 149.462 284.42 149.666 284.396 149.941C284.372 150.216 284.576 150.458 284.851 150.482L284.894 149.984L284.937 149.486ZM286.741 150.645C287.016 150.668 287.259 150.465 287.282 150.189C287.306 149.914 287.102 149.672 286.827 149.648L286.784 150.147L286.741 150.645ZM290.607 149.974C290.332 149.95 290.09 150.154 290.066 150.429C290.042 150.704 290.246 150.946 290.521 150.97L290.564 150.472L290.607 149.974ZM292.411 151.133C292.686 151.157 292.929 150.953 292.952 150.678C292.976 150.402 292.772 150.16 292.497 150.137L292.454 150.635L292.411 151.133ZM296.277 150.462C296.002 150.438 295.76 150.642 295.736 150.917C295.712 151.192 295.916 151.435 296.191 151.458L296.234 150.96L296.277 150.462ZM298.081 151.621C298.357 151.645 298.599 151.441 298.623 151.166C298.646 150.891 298.442 150.648 298.167 150.625L298.124 151.123L298.081 151.621ZM301.947 150.95C301.672 150.926 301.43 151.13 301.406 151.405C301.383 151.681 301.586 151.923 301.862 151.947L301.904 151.448L301.947 150.95ZM303.752 152.109C304.027 152.133 304.269 151.929 304.293 151.654C304.316 151.379 304.112 151.137 303.837 151.113L303.794 151.611L303.752 152.109ZM307.617 151.438C307.342 151.415 307.1 151.619 307.076 151.894C307.053 152.169 307.257 152.411 307.532 152.435L307.575 151.937L307.617 151.438ZM309.422 152.597C309.697 152.621 309.939 152.417 309.963 152.142C309.986 151.867 309.783 151.625 309.507 151.601L309.465 152.099L309.422 152.597ZM313.288 151.927C313.012 151.903 312.77 152.107 312.747 152.382C312.723 152.657 312.927 152.899 313.202 152.923L313.245 152.425L313.288 151.927ZM315.048 153.062C315.324 153.074 315.557 152.859 315.569 152.583C315.58 152.307 315.366 152.074 315.09 152.063L315.069 152.562L315.048 153.062ZM318.518 151.905C318.244 151.942 318.052 152.193 318.089 152.467C318.126 152.741 318.378 152.933 318.652 152.896L318.585 152.4L318.518 151.905ZM320.428 152.575C320.698 152.514 320.867 152.246 320.806 151.977C320.745 151.708 320.477 151.539 320.208 151.6L320.318 152.087L320.428 152.575ZM323.475 150.551C323.22 150.658 323.101 150.951 323.208 151.206C323.315 151.46 323.608 151.58 323.863 151.472L323.669 151.012L323.475 150.551ZM325.494 150.699C325.738 150.57 325.831 150.267 325.702 150.023C325.573 149.779 325.271 149.686 325.026 149.815L325.26 150.257L325.494 150.699ZM327.907 147.95C327.689 148.12 327.65 148.434 327.82 148.652C327.99 148.869 328.304 148.908 328.522 148.738L328.214 148.344L327.907 147.95ZM329.895 147.565C330.096 147.377 330.107 147.061 329.919 146.859C329.73 146.657 329.414 146.646 329.212 146.834L329.553 147.2L329.895 147.565ZM331.504 144.281C331.339 144.502 331.383 144.816 331.604 144.981C331.825 145.147 332.139 145.102 332.304 144.881L331.904 144.581L331.504 144.281ZM333.389 143.33C333.544 143.102 333.486 142.791 333.258 142.635C333.03 142.479 332.719 142.538 332.563 142.766L332.976 143.048L333.389 143.33ZM334.796 139.498C334.64 139.726 334.699 140.037 334.927 140.193C335.155 140.349 335.466 140.29 335.622 140.062L335.209 139.78L334.796 139.498ZM336.738 138.429C336.894 138.201 336.836 137.889 336.608 137.734C336.38 137.578 336.069 137.636 335.913 137.864L336.326 138.146L336.738 138.429ZM338.146 134.597C337.99 134.825 338.049 135.136 338.277 135.292C338.505 135.447 338.816 135.389 338.971 135.161L338.559 134.879L338.146 134.597ZM340.088 133.527C340.244 133.299 340.185 132.988 339.957 132.832C339.729 132.676 339.418 132.735 339.262 132.963L339.675 133.245L340.088 133.527ZM341.496 129.695C341.34 129.923 341.398 130.234 341.626 130.39C341.854 130.546 342.165 130.488 342.321 130.26L341.908 129.977L341.496 129.695ZM343.438 128.626C343.594 128.398 343.535 128.087 343.307 127.931C343.079 127.775 342.768 127.834 342.612 128.062L343.025 128.344L343.438 128.626ZM344.845 124.794C344.69 125.022 344.748 125.333 344.976 125.489C345.204 125.645 345.515 125.586 345.671 125.358L345.258 125.076L344.845 124.794ZM346.788 123.724C346.943 123.496 346.885 123.185 346.657 123.029C346.429 122.874 346.118 122.932 345.962 123.16L346.375 123.442L346.788 123.724ZM348.195 119.893C348.039 120.12 348.098 120.432 348.326 120.587C348.554 120.743 348.865 120.685 349.021 120.457L348.608 120.175L348.195 119.893ZM350.137 118.823C350.293 118.595 350.235 118.284 350.007 118.128C349.779 117.972 349.468 118.031 349.312 118.259L349.725 118.541L350.137 118.823ZM351.545 114.991C351.389 115.219 351.448 115.53 351.676 115.686C351.904 115.842 352.215 115.783 352.371 115.555L351.958 115.273L351.545 114.991ZM353.487 113.922C353.643 113.694 353.584 113.382 353.357 113.227C353.129 113.071 352.817 113.129 352.662 113.357L353.074 113.639L353.487 113.922ZM354.895 110.09C354.739 110.318 354.797 110.629 355.025 110.785C355.253 110.94 355.565 110.882 355.72 110.654L355.308 110.372L354.895 110.09ZM356.918 108.954C357.087 108.735 357.046 108.421 356.827 108.253C356.608 108.085 356.294 108.126 356.125 108.345L356.522 108.65L356.918 108.954ZM359.297 105.053C359.085 105.229 359.055 105.544 359.231 105.757C359.407 105.969 359.723 105.999 359.935 105.823L359.616 105.438L359.297 105.053ZM361.687 104.53C361.918 104.378 361.983 104.068 361.831 103.837C361.68 103.606 361.37 103.542 361.139 103.693L361.413 104.111L361.687 104.53ZM365.219 101.63C364.96 101.727 364.829 102.015 364.925 102.273C365.021 102.532 365.309 102.664 365.568 102.567L365.394 102.099L365.219 101.63ZM367.648 101.922C367.916 101.855 368.079 101.584 368.012 101.316C367.945 101.048 367.673 100.885 367.405 100.952L367.527 101.437L367.648 101.922ZM371.936 100.343C371.66 100.349 371.441 100.578 371.447 100.854C371.453 101.13 371.682 101.349 371.958 101.343L371.947 100.843L371.936 100.343ZM374.134 101.417C374.409 101.442 374.652 101.239 374.677 100.964C374.702 100.689 374.499 100.446 374.224 100.421L374.179 100.919L374.134 101.417ZM378.703 101.34C378.44 101.254 378.158 101.398 378.073 101.661C377.988 101.923 378.131 102.205 378.394 102.291L378.548 101.815L378.703 101.34ZM380.46 103.058C380.717 103.158 381.007 103.03 381.106 102.773C381.206 102.515 381.078 102.226 380.821 102.126L380.64 102.592L380.46 103.058ZM384.975 103.735C384.718 103.635 384.428 103.763 384.328 104.021C384.229 104.278 384.357 104.568 384.614 104.668L384.795 104.201L384.975 103.735ZM386.691 105.472C386.949 105.572 387.238 105.444 387.338 105.186C387.438 104.929 387.31 104.639 387.052 104.54L386.872 105.006L386.691 105.472ZM391.207 106.149C390.949 106.049 390.66 106.177 390.56 106.434C390.46 106.692 390.588 106.982 390.846 107.081L391.026 106.615L391.207 106.149ZM392.923 107.886C393.18 107.986 393.47 107.858 393.57 107.6C393.669 107.343 393.542 107.053 393.284 106.953L393.103 107.42L392.923 107.886ZM397.438 108.562C397.181 108.463 396.891 108.591 396.792 108.848C396.692 109.106 396.82 109.395 397.077 109.495L397.258 109.029L397.438 108.562ZM399.155 110.299C399.412 110.399 399.702 110.271 399.801 110.014C399.901 109.756 399.773 109.467 399.516 109.367L399.335 109.833L399.155 110.299ZM403.67 110.976C403.413 110.876 403.123 111.004 403.023 111.262C402.924 111.519 403.051 111.809 403.309 111.909L403.49 111.442L403.67 110.976ZM405.263 112.641C405.525 112.729 405.808 112.588 405.896 112.326C405.984 112.064 405.843 111.781 405.581 111.693L405.422 112.167L405.263 112.641ZM409.181 112.532C408.907 112.495 408.656 112.687 408.619 112.961C408.582 113.234 408.774 113.486 409.048 113.523L409.115 113.027L409.181 112.532ZM410.986 113.689C411.262 113.7 411.494 113.484 411.504 113.209C411.515 112.933 411.299 112.7 411.023 112.69L411.005 113.19L410.986 113.689ZM414.713 112.475C414.44 112.518 414.253 112.773 414.296 113.046C414.338 113.319 414.593 113.506 414.866 113.464L414.79 112.97L414.713 112.475ZM416.772 113.075C417.04 113.007 417.202 112.735 417.134 112.467C417.066 112.199 416.794 112.038 416.526 112.106L416.649 112.59L416.772 113.075ZM420.007 110.861C419.757 110.978 419.649 111.276 419.766 111.526C419.883 111.776 420.181 111.884 420.431 111.767L420.219 111.314L420.007 110.861ZM422.152 110.861C422.39 110.721 422.469 110.414 422.329 110.176C422.189 109.938 421.883 109.859 421.645 109.999L421.898 110.43L422.152 110.861ZM424.641 107.833C424.433 108.015 424.413 108.331 424.595 108.539C424.777 108.746 425.093 108.767 425.301 108.585L424.971 108.209L424.641 107.833ZM426.7 107.233C426.889 107.032 426.88 106.716 426.679 106.526C426.478 106.337 426.161 106.347 425.972 106.548L426.336 106.891L426.7 107.233ZM428.237 103.627C428.089 103.861 428.159 104.169 428.392 104.317C428.626 104.464 428.935 104.395 429.082 104.161L428.66 103.894L428.237 103.627ZM430.042 102.47C430.166 102.223 430.067 101.922 429.821 101.798C429.574 101.673 429.274 101.772 429.149 102.019L429.595 102.244L430.042 102.47ZM430.495 98.5756C430.419 98.8411 430.573 99.1179 430.839 99.1938C431.104 99.2697 431.381 99.116 431.457 98.8505L430.976 98.713L430.495 98.5756ZM431.926 96.9621C431.99 96.6933 431.823 96.424 431.554 96.3605C431.286 96.297 431.016 96.4634 430.953 96.7321L431.439 96.8471L431.926 96.9621ZM431.847 92.9462C431.784 93.2149 431.95 93.4843 432.219 93.5478C432.488 93.6113 432.757 93.4449 432.821 93.1761L432.334 93.0611L431.847 92.9462ZM433.268 91.2831C433.331 91.0144 433.165 90.7451 432.896 90.6816C432.627 90.6181 432.358 90.7845 432.295 91.0532L432.781 91.1682L433.268 91.2831ZM433.189 87.2673C433.126 87.536 433.292 87.8053 433.561 87.8688C433.83 87.9323 434.099 87.7659 434.162 87.4972L433.676 87.3822L433.189 87.2673ZM434.61 85.6042C434.673 85.3355 434.507 85.0662 434.238 85.0027C433.969 84.9392 433.7 85.1055 433.636 85.3743L434.123 85.4893L434.61 85.6042ZM434.531 81.5883C434.467 81.8571 434.634 82.1264 434.903 82.1899C435.171 82.2534 435.441 82.087 435.504 81.8183L435.018 81.7033L434.531 81.5883ZM435.951 79.9253C436.015 79.6566 435.849 79.3872 435.58 79.3237C435.311 79.2602 435.042 79.4266 434.978 79.6954L435.465 79.8103L435.951 79.9253ZM435.873 75.9094C435.809 76.1782 435.976 76.4475 436.244 76.511C436.513 76.5745 436.782 76.4081 436.846 76.1394L436.359 76.0244L435.873 75.9094ZM437.293 74.2464C437.357 73.9777 437.19 73.7083 436.922 73.6448C436.653 73.5813 436.383 73.7477 436.32 74.0164L436.807 74.1314L437.293 74.2464ZM437.215 70.2305C437.151 70.4993 437.317 70.7686 437.586 70.8321C437.855 70.8956 438.124 70.7292 438.188 70.4604L437.701 70.3455L437.215 70.2305ZM438.635 68.5675C438.698 68.2987 438.532 68.0294 438.263 67.9659C437.995 67.9024 437.725 68.0688 437.662 68.3375L438.148 68.4525L438.635 68.5675ZM438.556 64.5516C438.493 64.8203 438.659 65.0897 438.928 65.1532C439.197 65.2167 439.466 65.0503 439.53 64.7815L439.043 64.6666L438.556 64.5516ZM439.977 62.8886C440.04 62.6198 439.874 62.3505 439.605 62.287C439.336 62.2235 439.067 62.3899 439.004 62.6586L439.49 62.7736L439.977 62.8886ZM439.898 58.8727C439.835 59.1414 440.001 59.4108 440.27 59.4743C440.538 59.5377 440.808 59.3714 440.871 59.1026L440.385 58.9876L439.898 58.8727ZM441.319 57.2096C441.382 56.9409 441.216 56.6716 440.947 56.6081C440.678 56.5446 440.409 56.711 440.345 56.9797L440.832 57.0947L441.319 57.2096ZM441.24 53.1938C441.176 53.4625 441.343 53.7318 441.611 53.7953C441.88 53.8588 442.15 53.6924 442.213 53.4237L441.726 53.3087L441.24 53.1938ZM442.696 51.4935C442.774 51.2284 442.621 50.9508 442.356 50.8734C442.091 50.7961 441.814 50.9483 441.736 51.2134L442.216 51.3534L442.696 51.4935ZM443.352 47.2628C443.221 47.5061 443.312 47.8092 443.556 47.9398C443.799 48.0705 444.102 47.9791 444.233 47.7358L443.792 47.4993L443.352 47.2628ZM445.287 45.9978C445.442 45.7695 445.383 45.4585 445.154 45.3032C444.926 45.1479 444.615 45.2071 444.46 45.4354L444.873 45.7166L445.287 45.9978ZM447.214 42.1754C447.015 42.3666 447.009 42.6831 447.2 42.8823C447.391 43.0815 447.708 43.088 447.907 42.8967L447.561 42.536L447.214 42.1754ZM449.445 41.567C449.663 41.3974 449.702 41.0833 449.532 40.8653C449.363 40.6473 449.049 40.6081 448.831 40.7776L449.138 41.1723L449.445 41.567ZM452.454 38.5218C452.205 38.6426 452.102 38.9418 452.223 39.1901C452.344 39.4384 452.643 39.5419 452.891 39.4211L452.672 38.9715L452.454 38.5218ZM454.763 38.629C455.022 38.5349 455.157 38.2481 455.062 37.9885C454.968 37.7289 454.681 37.5948 454.422 37.689L454.592 38.159L454.763 38.629ZM458.564 36.66C458.291 36.6983 458.1 36.9511 458.138 37.2245C458.177 37.498 458.429 37.6886 458.703 37.6503L458.633 37.1552L458.564 36.66ZM460.695 37.4495C460.97 37.4254 461.174 37.1829 461.15 36.9078C461.126 36.6327 460.883 36.4292 460.608 36.4533L460.652 36.9514L460.695 37.4495ZM464.534 36.1096C464.259 36.1337 464.055 36.3762 464.08 36.6513C464.104 36.9264 464.346 37.1299 464.621 37.1058L464.578 36.6077L464.534 36.1096ZM466.584 36.934C466.859 36.9099 467.063 36.6674 467.039 36.3923C467.015 36.1172 466.772 35.9137 466.497 35.9378L466.541 36.4359L466.584 36.934ZM470.423 35.5941C470.148 35.6182 469.944 35.8607 469.969 36.1358C469.993 36.4109 470.235 36.6144 470.51 36.5903L470.467 36.0922L470.423 35.5941ZM472.473 36.4185C472.748 36.3944 472.952 36.1519 472.928 35.8768C472.904 35.6017 472.661 35.3982 472.386 35.4223L472.43 35.9204L472.473 36.4185ZM476.312 35.0786C476.037 35.1027 475.833 35.3452 475.858 35.6203C475.882 35.8954 476.124 36.0989 476.399 36.0748L476.356 35.5767L476.312 35.0786ZM478.362 35.903C478.637 35.8789 478.841 35.6363 478.817 35.3613C478.793 35.0862 478.55 34.8827 478.275 34.9068L478.319 35.4049L478.362 35.903ZM482.201 34.5631C481.926 34.5872 481.723 34.8297 481.747 35.1048C481.771 35.3799 482.013 35.5834 482.288 35.5593L482.245 35.0612L482.201 34.5631ZM484.251 35.3874C484.526 35.3634 484.73 35.1208 484.706 34.8457C484.682 34.5707 484.439 34.3672 484.164 34.3913L484.208 34.8893L484.251 35.3874ZM488.09 34.0476C487.815 34.0717 487.612 34.3142 487.636 34.5893C487.66 34.8644 487.902 35.0679 488.177 35.0438L488.134 34.5457L488.09 34.0476ZM490.14 34.8719C490.415 34.8479 490.619 34.6053 490.595 34.3302C490.571 34.0551 490.328 33.8517 490.053 33.8757L490.097 34.3738L490.14 34.8719ZM493.979 33.5321C493.704 33.5562 493.501 33.7987 493.525 34.0738C493.549 34.3489 493.791 34.5523 494.066 34.5283L494.023 34.0302L493.979 33.5321ZM496.029 34.3564C496.304 34.3323 496.508 34.0898 496.484 33.8147C496.46 33.5396 496.217 33.3362 495.942 33.3602L495.986 33.8583L496.029 34.3564ZM499.868 33.0166C499.593 33.0406 499.39 33.2832 499.414 33.5583C499.438 33.8334 499.68 34.0368 499.955 34.0128L499.912 33.5147L499.868 33.0166ZM501.918 33.8409C502.194 33.8168 502.397 33.5743 502.373 33.2992C502.349 33.0241 502.106 32.8206 501.831 32.8447L501.875 33.3428L501.918 33.8409ZM505.757 32.5011C505.482 32.5251 505.279 32.7677 505.303 33.0428C505.327 33.3178 505.569 33.5213 505.844 33.4972L505.801 32.9992L505.757 32.5011ZM508.119 33.2566C508.392 33.2151 508.579 32.9602 508.538 32.6872C508.496 32.4142 508.242 32.2265 507.969 32.268L508.044 32.7623L508.119 33.2566ZM512.721 30.9123C512.467 31.0211 512.349 31.315 512.458 31.5688C512.567 31.8226 512.861 31.9402 513.115 31.8314L512.918 31.3719L512.721 30.9123ZM515.218 30.8135C515.464 30.6888 515.563 30.388 515.438 30.1416C515.314 29.8952 515.013 29.7965 514.766 29.9212L514.992 30.3673L515.218 30.8135ZM518.459 28.0525C518.213 28.1771 518.114 28.478 518.239 28.7244C518.363 28.9707 518.664 29.0694 518.911 28.9447L518.685 28.4986L518.459 28.0525ZM520.757 28.0103C521.003 27.8856 521.102 27.5848 520.977 27.3384C520.853 27.0921 520.552 26.9934 520.305 27.1181L520.531 27.5642L520.757 28.0103ZM523.998 25.2493C523.752 25.374 523.653 25.6748 523.778 25.9212C523.903 26.1676 524.203 26.2663 524.45 26.1416L524.224 25.6954L523.998 25.2493ZM526.296 25.2072C526.543 25.0825 526.641 24.7817 526.517 24.5353C526.392 24.2889 526.091 24.1903 525.845 24.3149L526.07 24.7611L526.296 25.2072ZM529.537 22.4462C529.291 22.5709 529.192 22.8717 529.317 23.1181C529.442 23.3645 529.743 23.4631 529.989 23.3384L529.763 22.8923L529.537 22.4462ZM531.835 22.4041C532.082 22.2794 532.18 21.9786 532.056 21.7322C531.931 21.4858 531.63 21.3871 531.384 21.5118L531.61 21.9579L531.835 22.4041ZM535.077 19.643C534.83 19.7677 534.732 20.0685 534.856 20.3149C534.981 20.5613 535.282 20.66 535.528 20.5353L535.302 20.0892L535.077 19.643ZM537.375 19.6009C537.621 19.4762 537.72 19.1754 537.595 18.929C537.47 18.6826 537.169 18.584 536.923 18.7087L537.149 19.1548L537.375 19.6009ZM540.616 16.8399C540.37 16.9646 540.271 17.2654 540.396 17.5118C540.52 17.7582 540.821 17.8568 541.067 17.7322L540.842 17.286L540.616 16.8399ZM542.914 16.7978C543.16 16.6731 543.259 16.3723 543.134 16.1259C543.009 15.8795 542.709 15.7808 542.462 15.9055L542.688 16.3517L542.914 16.7978ZM546.155 14.0368C545.909 14.1614 545.81 14.4623 545.935 14.7087C546.059 14.955 546.36 15.0537 546.607 14.929L546.381 14.4829L546.155 14.0368ZM548.453 13.9946C548.699 13.8699 548.798 13.5691 548.673 13.3227C548.549 13.0764 548.248 12.9777 548.001 13.1024L548.227 13.5485L548.453 13.9946ZM551.694 11.2336C551.448 11.3583 551.349 11.6591 551.474 11.9055C551.599 12.1519 551.899 12.2506 552.146 12.1259L551.92 11.6797L551.694 11.2336ZM553.992 11.1915C554.239 11.0668 554.337 10.766 554.213 10.5196C554.088 10.2732 553.787 10.1746 553.541 10.2992L553.766 10.7454L553.992 11.1915ZM557.233 8.43048C556.987 8.55517 556.888 8.85598 557.013 9.10237C557.138 9.34876 557.439 9.44742 557.685 9.32274L557.459 8.87661L557.233 8.43048ZM559.531 8.38836C559.778 8.26367 559.876 7.96285 559.752 7.71646C559.627 7.47007 559.326 7.37141 559.08 7.4961L559.306 7.94223L559.531 8.38836ZM562.773 5.62734C562.526 5.75203 562.428 6.05285 562.552 6.29923C562.677 6.54562 562.978 6.64428 563.224 6.5196L562.998 6.07347L562.773 5.62734ZM565.071 5.58522C565.317 5.46053 565.416 5.15971 565.291 4.91332C565.166 4.66693 564.865 4.56827 564.619 4.69296L564.845 5.13909L565.071 5.58522ZM568.312 2.8242C568.065 2.94889 567.967 3.2497 568.091 3.49609C568.216 3.74248 568.517 3.84114 568.763 3.71646L568.538 3.27033L568.312 2.8242ZM570.61 2.78208C570.856 2.65739 570.955 2.35657 570.83 2.11018C570.706 1.86379 570.405 1.76513 570.158 1.88982L570.384 2.33595L570.61 2.78208ZM573.851 0.0210599C573.605 0.145747 573.506 0.446563 573.631 0.692953C573.755 0.939343 574.056 1.038 574.303 0.913315L574.077 0.467188L573.851 0.0210599ZM0 160.925L0.388805 161.239L0.993667 160.491L0.604862 160.177L0.216057 159.863L-0.388805 160.611L0 160.925ZM3.02431 157.185L3.41312 157.499L4.62284 156.003L4.23403 155.689L3.84523 155.374L2.63551 156.87L3.02431 157.185ZM6.65348 152.696L7.04229 153.011L8.25201 151.514L7.86321 151.2L7.4744 150.886L6.26468 152.382L6.65348 152.696ZM10.2827 148.208L10.6715 148.522L11.8812 147.026L11.4924 146.712L11.1036 146.397L9.89385 147.893L10.2827 148.208ZM13.9118 143.719L14.3006 144.034L15.5104 142.538L15.1216 142.223L14.7327 141.909L13.523 143.405L13.9118 143.719ZM17.541 139.231L17.9298 139.545L19.1395 138.049L18.7507 137.735L18.3619 137.42L17.1522 138.917L17.541 139.231ZM21.1702 134.743L21.559 135.057L22.7687 133.561L22.3799 133.246L21.9911 132.932L20.7814 134.428L21.1702 134.743ZM24.7993 130.254L25.1882 130.568L26.3979 129.072L26.0091 128.758L25.6203 128.444L24.4105 129.94L24.7993 130.254ZM28.4285 125.766L28.8173 126.08L30.027 124.584L29.6382 124.27L29.2494 123.955L28.0397 125.451L28.4285 125.766ZM32.0577 121.277L32.4465 121.592L33.6562 120.095L33.2674 119.781L32.8786 119.467L31.6689 120.963L32.0577 121.277ZM35.6869 116.789L36.0757 117.103L36.6805 116.355L36.2917 116.041L35.9029 115.726L35.2981 116.474L35.6869 116.789ZM36.2917 116.041L36.6805 116.355C36.8938 116.091 37.1132 115.834 37.3385 115.583L36.9665 115.249L36.5945 114.915C36.3577 115.179 36.1271 115.449 35.9029 115.726L36.2917 116.041ZM40.0475 112.465L40.3424 112.869C40.8895 112.469 41.456 112.099 42.0394 111.76L41.7881 111.327L41.5367 110.895C40.9234 111.252 40.3278 111.641 39.7526 112.061L40.0475 112.465ZM45.5751 109.623L45.7319 110.098C46.3728 109.887 47.0255 109.708 47.6874 109.564L47.5808 109.075L47.4742 108.587C46.7783 108.738 46.0921 108.926 45.4184 109.149L45.5751 109.623ZM51.708 108.616L51.7114 109.116C52.0485 109.114 52.3866 109.12 52.7254 109.136L52.748 108.636L52.7706 108.137C52.4145 108.121 52.059 108.114 51.7047 108.116L51.708 108.616ZM52.748 108.636L52.7254 109.136L53.7929 109.184L53.8155 108.684L53.8381 108.185L52.7706 108.137L52.748 108.636ZM58.0854 108.878L58.0628 109.377L60.1978 109.474L60.2204 108.974L60.243 108.475L58.108 108.378L58.0854 108.878ZM64.4903 109.167L64.4677 109.667L66.6027 109.764L66.6253 109.264L66.6479 108.765L64.5129 108.668L64.4903 109.167ZM70.8952 109.457L70.8726 109.957L73.0076 110.053L73.0302 109.554L73.0528 109.054L70.9178 108.958L70.8952 109.457ZM77.3001 109.747L77.2775 110.247L79.4125 110.343L79.4351 109.844L79.4577 109.344L77.3228 109.248L77.3001 109.747ZM83.7051 110.037L83.6825 110.536L85.8174 110.633L85.84 110.134L85.8626 109.634L83.7277 109.537L83.7051 110.037ZM90.11 110.327L90.0874 110.826L91.1549 110.875L91.1775 110.375L91.2001 109.876L90.1326 109.827L90.11 110.327ZM91.1775 110.375L91.1339 110.873L92.1737 110.964L92.2172 110.466L92.2607 109.968L91.221 109.877L91.1775 110.375ZM96.3761 110.829L96.3326 111.327L98.4121 111.509L98.4556 111.011L98.4991 110.513L96.4197 110.331L96.3761 110.829ZM102.615 111.374L102.571 111.872L104.651 112.054L104.694 111.556L104.738 111.058L102.658 110.876L102.615 111.374ZM108.853 111.919L108.81 112.417L110.889 112.599L110.932 112.101L110.976 111.603L108.897 111.421L108.853 111.919ZM115.091 112.464L115.048 112.962L117.127 113.144L117.171 112.646L117.214 112.148L115.135 111.966L115.091 112.464ZM121.33 113.009L121.286 113.507L123.366 113.689L123.409 113.191L123.453 112.693L121.373 112.511L121.33 113.009ZM127.568 113.554L127.525 114.052L129.604 114.234L129.648 113.736L129.691 113.238L127.612 113.056L127.568 113.554ZM133.807 114.099L133.763 114.597L134.803 114.688L134.846 114.19L134.89 113.692L133.85 113.601L133.807 114.099ZM134.846 114.19L134.803 114.688C135.089 114.713 135.375 114.732 135.661 114.745L135.683 114.245L135.706 113.746C135.434 113.734 135.162 113.716 134.89 113.692L134.846 114.19ZM139.032 114.116L139.093 114.612C139.662 114.542 140.228 114.448 140.788 114.331L140.686 113.841L140.583 113.352C140.05 113.464 139.512 113.553 138.971 113.62L139.032 114.116ZM143.897 112.882L144.079 113.348C144.612 113.139 145.137 112.907 145.652 112.653L145.43 112.205L145.209 111.756C144.72 111.997 144.221 112.218 143.714 112.417L143.897 112.882ZM148.301 110.476L148.594 110.882C148.826 110.714 149.055 110.541 149.28 110.364L148.971 109.971L148.661 109.578C148.446 109.747 148.229 109.912 148.008 110.071L148.301 110.476ZM148.971 109.971L149.28 110.364L150.05 109.757L149.74 109.364L149.43 108.972L148.661 109.578L148.971 109.971ZM152.818 106.937L153.128 107.33L154.667 106.116L154.357 105.724L154.048 105.331L152.509 106.545L152.818 106.937ZM157.435 103.297L157.745 103.689L159.284 102.476L158.974 102.083L158.665 101.69L157.126 102.904L157.435 103.297ZM162.052 99.656L162.362 100.049L163.901 98.8351L163.591 98.4424L163.282 98.0498L161.743 99.2633L162.052 99.656ZM166.669 96.0154L166.979 96.408L168.518 95.1945L168.208 94.8019L167.899 94.4092L166.36 95.6228L166.669 96.0154ZM171.286 92.3748L171.596 92.7674L173.135 91.5539L172.825 91.1613L172.516 90.7687L170.977 91.9822L171.286 92.3748ZM175.904 88.7342L176.213 89.1269L177.752 87.9133L177.443 87.5207L177.133 87.1281L175.594 88.3416L175.904 88.7342ZM180.521 85.0936L180.83 85.4863L182.369 84.2728L182.06 83.8801L181.75 83.4875L180.211 84.701L180.521 85.0936ZM185.138 81.4531L185.447 81.8457L186.986 80.6322L186.677 80.2395L186.367 79.8469L184.828 81.0604L185.138 81.4531ZM189.755 77.8125L190.064 78.2051L191.603 76.9916L191.294 76.599L190.984 76.2063L189.445 77.4199L189.755 77.8125ZM194.372 74.1719L194.681 74.5645L196.221 73.351L195.911 72.9584L195.601 72.5658L194.062 73.7793L194.372 74.1719ZM198.989 70.5313L199.299 70.924L200.838 69.7104L200.528 69.3178L200.218 68.9252L198.679 70.1387L198.989 70.5313ZM203.606 66.8907L203.916 67.2834L204.685 66.6766L204.376 66.284L204.066 65.8913L203.296 66.4981L203.606 66.8907ZM204.376 66.284L204.685 66.6766C204.936 66.4791 205.192 66.2966 205.454 66.1288L205.184 65.708L204.914 65.2872C204.625 65.4725 204.342 65.6739 204.066 65.8913L204.376 66.284ZM208.855 64.2789L208.94 64.7716C209.563 64.6643 210.192 64.6204 210.817 64.6379L210.831 64.1381L210.845 63.6383C210.154 63.619 209.459 63.6674 208.77 63.7862L208.855 64.2789ZM214.673 65.0162L214.469 65.4725C215.039 65.7282 215.586 66.0407 216.101 66.4079L216.391 66.0009L216.682 65.594C216.113 65.1879 215.508 64.8424 214.878 64.5599L214.673 65.0162ZM219.078 68.8831L218.652 69.1448C218.814 69.4096 218.966 69.6854 219.106 69.9721L219.555 69.7529L220.005 69.5337C219.851 69.218 219.683 68.9138 219.504 68.6214L219.078 68.8831ZM219.555 69.7529L219.106 69.9721L219.529 70.8399L219.979 70.6207L220.428 70.4015L220.005 69.5337L219.555 69.7529ZM221.672 74.0919L221.222 74.3111L222.069 76.0467L222.518 75.8275L222.967 75.6083L222.121 73.8727L221.672 74.0919ZM224.211 79.2987L223.762 79.5179L224.608 81.2535L225.057 81.0343L225.507 80.8151L224.66 79.0795L224.211 79.2987ZM226.75 84.5055L226.301 84.7247L227.148 86.4603L227.597 86.2411L228.046 86.022L227.2 84.2864L226.75 84.5055ZM229.29 89.7124L228.841 89.9315L229.687 91.6672L230.136 91.448L230.586 91.2288L229.739 89.4932L229.29 89.7124ZM231.829 94.9192L231.38 95.1384L232.227 96.874L232.676 96.6548L233.125 96.4356L232.279 94.7L231.829 94.9192ZM234.369 100.126L233.92 100.345L234.766 102.081L235.215 101.862L235.665 101.642L234.818 99.9068L234.369 100.126ZM236.908 105.333L236.459 105.552L237.305 107.288L237.755 107.068L238.204 106.849L237.358 105.114L236.908 105.333ZM239.448 110.54L238.998 110.759L239.845 112.494L240.294 112.275L240.744 112.056L239.897 110.32L239.448 110.54ZM241.987 115.746L241.538 115.966L242.384 117.701L242.834 117.482L243.283 117.263L242.437 115.527L241.987 115.746ZM244.527 120.953L244.077 121.172L244.924 122.908L245.373 122.689L245.823 122.47L244.976 120.734L244.527 120.953ZM247.066 126.16L246.617 126.379L247.463 128.115L247.913 127.896L248.362 127.677L247.516 125.941L247.066 126.16ZM249.606 131.367L249.156 131.586L250.003 133.322L250.452 133.103L250.902 132.883L250.055 131.148L249.606 131.367ZM252.145 136.574L251.696 136.793L252.119 137.661L252.568 137.442L253.018 137.222L252.595 136.355L252.145 136.574ZM252.568 137.442L252.119 137.661C252.291 138.014 252.473 138.361 252.664 138.701L253.1 138.457L253.536 138.212C253.355 137.888 253.182 137.558 253.018 137.222L252.568 137.442ZM255.778 142.163L255.408 142.501C255.938 143.08 256.499 143.627 257.088 144.14L257.417 143.763L257.745 143.386C257.184 142.898 256.65 142.377 256.147 141.826L255.778 142.163ZM261.187 146.35L260.953 146.792C261.643 147.158 262.356 147.485 263.087 147.77L263.269 147.304L263.451 146.839C262.755 146.567 262.078 146.256 261.421 145.908L261.187 146.35ZM267.691 148.47L267.619 148.965C268.005 149.02 268.394 149.065 268.786 149.099L268.829 148.601L268.872 148.102C268.499 148.07 268.129 148.028 267.762 147.975L267.691 148.47ZM268.829 148.601L268.786 149.099L269.731 149.18L269.774 148.682L269.817 148.184L268.872 148.102L268.829 148.601ZM273.554 149.007L273.511 149.506L275.401 149.668L275.444 149.17L275.487 148.672L273.597 148.509L273.554 149.007ZM279.224 149.496L279.181 149.994L281.071 150.156L281.114 149.658L281.157 149.16L279.267 148.997L279.224 149.496ZM284.894 149.984L284.851 150.482L286.741 150.645L286.784 150.147L286.827 149.648L284.937 149.486L284.894 149.984ZM290.564 150.472L290.521 150.97L292.411 151.133L292.454 150.635L292.497 150.137L290.607 149.974L290.564 150.472ZM296.234 150.96L296.191 151.458L298.081 151.621L298.124 151.123L298.167 150.625L296.277 150.462L296.234 150.96ZM301.904 151.448L301.862 151.947L303.752 152.109L303.794 151.611L303.837 151.113L301.947 150.95L301.904 151.448ZM307.575 151.937L307.532 152.435L309.422 152.597L309.465 152.099L309.507 151.601L307.617 151.438L307.575 151.937ZM313.245 152.425L313.202 152.923L314.147 153.004L314.19 152.506L314.233 152.008L313.288 151.927L313.245 152.425ZM314.19 152.506L314.147 153.004C314.448 153.03 314.748 153.049 315.048 153.062L315.069 152.562L315.09 152.063C314.805 152.051 314.519 152.033 314.233 152.008L314.19 152.506ZM318.585 152.4L318.652 152.896C319.25 152.815 319.843 152.708 320.428 152.575L320.318 152.087L320.208 151.6C319.651 151.726 319.087 151.828 318.518 151.905L318.585 152.4ZM323.669 151.012L323.863 151.472C324.418 151.239 324.962 150.981 325.494 150.699L325.26 150.257L325.026 149.815C324.52 150.083 324.002 150.328 323.475 150.551L323.669 151.012ZM328.214 148.344L328.522 148.738C328.995 148.369 329.453 147.977 329.895 147.565L329.553 147.2L329.212 146.834C328.792 147.226 328.357 147.598 327.907 147.95L328.214 148.344ZM331.904 144.581L332.304 144.881C332.484 144.641 332.66 144.396 332.83 144.147L332.417 143.865L332.005 143.583C331.843 143.82 331.676 144.053 331.504 144.281L331.904 144.581ZM332.417 143.865L332.83 144.147L333.389 143.33L332.976 143.048L332.563 142.766L332.005 143.583L332.417 143.865ZM335.209 139.78L335.622 140.062L336.738 138.429L336.326 138.146L335.913 137.864L334.796 139.498L335.209 139.78ZM338.559 134.879L338.971 135.161L340.088 133.527L339.675 133.245L339.262 132.963L338.146 134.597L338.559 134.879ZM341.908 129.977L342.321 130.26L343.438 128.626L343.025 128.344L342.612 128.062L341.496 129.695L341.908 129.977ZM345.258 125.076L345.671 125.358L346.788 123.724L346.375 123.442L345.962 123.16L344.845 124.794L345.258 125.076ZM348.608 120.175L349.021 120.457L350.137 118.823L349.725 118.541L349.312 118.259L348.195 119.893L348.608 120.175ZM351.958 115.273L352.371 115.555L353.487 113.922L353.074 113.639L352.662 113.357L351.545 114.991L351.958 115.273ZM355.308 110.372L355.72 110.654L356.279 109.837L355.866 109.555L355.453 109.273L354.895 110.09L355.308 110.372ZM355.866 109.555L356.279 109.837C356.485 109.535 356.698 109.241 356.918 108.954L356.522 108.65L356.125 108.345C355.894 108.647 355.67 108.956 355.453 109.273L355.866 109.555ZM359.616 105.438L359.935 105.823C360.497 105.357 361.082 104.926 361.687 104.53L361.413 104.111L361.139 103.693C360.503 104.11 359.888 104.563 359.297 105.053L359.616 105.438ZM365.394 102.099L365.568 102.567C366.249 102.314 366.943 102.098 367.648 101.922L367.527 101.437L367.405 100.952C366.665 101.137 365.935 101.364 365.219 101.63L365.394 102.099ZM371.947 100.843L371.958 101.343C372.681 101.327 373.408 101.351 374.134 101.417L374.179 100.919L374.224 100.421C373.46 100.352 372.697 100.326 371.936 100.343L371.947 100.843ZM378.548 101.815L378.394 102.291C378.738 102.402 379.08 102.524 379.421 102.656L379.602 102.19L379.782 101.724C379.424 101.585 379.064 101.457 378.703 101.34L378.548 101.815ZM379.602 102.19L379.421 102.656L380.46 103.058L380.64 102.592L380.821 102.126L379.782 101.724L379.602 102.19ZM384.795 104.201L384.614 104.668L386.691 105.472L386.872 105.006L387.052 104.54L384.975 103.735L384.795 104.201ZM391.026 106.615L390.846 107.081L392.923 107.886L393.103 107.42L393.284 106.953L391.207 106.149L391.026 106.615ZM397.258 109.029L397.077 109.495L399.155 110.299L399.335 109.833L399.516 109.367L397.438 108.562L397.258 109.029ZM403.49 111.442L403.309 111.909L404.348 112.311L404.528 111.845L404.709 111.378L403.67 110.976L403.49 111.442ZM404.528 111.845L404.348 112.311C404.652 112.429 404.957 112.539 405.263 112.641L405.422 112.167L405.581 111.693C405.289 111.596 404.999 111.491 404.709 111.378L404.528 111.845ZM409.115 113.027L409.048 113.523C409.695 113.61 410.342 113.665 410.986 113.689L411.005 113.19L411.023 112.69C410.411 112.667 409.797 112.614 409.181 112.532L409.115 113.027ZM414.79 112.97L414.866 113.464C415.509 113.364 416.145 113.234 416.772 113.075L416.649 112.59L416.526 112.106C415.93 112.257 415.325 112.381 414.713 112.475L414.79 112.97ZM420.219 111.314L420.431 111.767C421.019 111.492 421.593 111.19 422.152 110.861L421.898 110.43L421.645 109.999C421.113 110.312 420.566 110.6 420.007 110.861L420.219 111.314ZM424.971 108.209L425.301 108.585C425.787 108.158 426.254 107.707 426.7 107.233L426.336 106.891L425.972 106.548C425.548 106.998 425.104 107.427 424.641 107.833L424.971 108.209ZM428.66 103.894L429.082 104.161C429.427 103.617 429.747 103.052 430.042 102.47L429.595 102.244L429.149 102.019C428.869 102.573 428.564 103.109 428.237 103.627L428.66 103.894ZM430.976 98.713L431.457 98.8505C431.545 98.5402 431.627 98.2262 431.702 97.9086L431.216 97.7936L430.729 97.6786C430.658 97.9812 430.58 98.2802 430.495 98.5756L430.976 98.713ZM431.216 97.7936L431.702 97.9086L431.926 96.9621L431.439 96.8471L430.953 96.7321L430.729 97.6786L431.216 97.7936ZM432.334 93.0611L432.821 93.1761L433.268 91.2831L432.781 91.1682L432.295 91.0532L431.847 92.9462L432.334 93.0611ZM433.676 87.3822L434.162 87.4972L434.61 85.6042L434.123 85.4893L433.636 85.3743L433.189 87.2673L433.676 87.3822ZM435.018 81.7033L435.504 81.8183L435.951 79.9253L435.465 79.8103L434.978 79.6954L434.531 81.5883L435.018 81.7033ZM436.359 76.0244L436.846 76.1394L437.293 74.2464L436.807 74.1314L436.32 74.0164L435.873 75.9094L436.359 76.0244ZM437.701 70.3455L438.188 70.4604L438.635 68.5675L438.148 68.4525L437.662 68.3375L437.215 70.2305L437.701 70.3455ZM439.043 64.6666L439.53 64.7815L439.977 62.8886L439.49 62.7736L439.004 62.6586L438.556 64.5516L439.043 64.6666ZM440.385 58.9876L440.871 59.1026L441.319 57.2096L440.832 57.0947L440.345 56.9797L439.898 58.8727L440.385 58.9876ZM441.726 53.3087L442.213 53.4237L442.437 52.4772L441.95 52.3622L441.464 52.2473L441.24 53.1938L441.726 53.3087ZM441.95 52.3622L442.437 52.4772C442.515 52.1457 442.602 51.8177 442.696 51.4935L442.216 51.3534L441.736 51.2134C441.637 51.5542 441.546 51.8989 441.464 52.2473L441.95 52.3622ZM443.792 47.4993L444.233 47.7358C444.555 47.1363 444.907 46.5563 445.287 45.9978L444.873 45.7166L444.46 45.4354C444.06 46.0226 443.69 46.6324 443.352 47.2628L443.792 47.4993ZM447.561 42.536L447.907 42.8967C448.396 42.4271 448.909 41.9832 449.445 41.567L449.138 41.1723L448.831 40.7776C448.268 41.2152 447.728 41.6817 447.214 42.1754L447.561 42.536ZM452.672 38.9715L452.891 39.4211C453.499 39.1258 454.123 38.8611 454.763 38.629L454.592 38.159L454.422 37.689C453.749 37.933 453.092 38.2113 452.454 38.5218L452.672 38.9715ZM458.633 37.1552L458.703 37.6503C459.037 37.6035 459.374 37.5651 459.714 37.5354L459.67 37.0373L459.626 36.5392C459.27 36.5704 458.916 36.6108 458.564 36.66L458.633 37.1552ZM459.67 37.0373L459.714 37.5354L460.695 37.4495L460.652 36.9514L460.608 36.4533L459.626 36.5392L459.67 37.0373ZM464.578 36.6077L464.621 37.1058L466.584 36.934L466.541 36.4359L466.497 35.9378L464.534 36.1096L464.578 36.6077ZM470.467 36.0922L470.51 36.5903L472.473 36.4185L472.43 35.9204L472.386 35.4223L470.423 35.5941L470.467 36.0922ZM476.356 35.5767L476.399 36.0748L478.362 35.903L478.319 35.4049L478.275 34.9068L476.312 35.0786L476.356 35.5767ZM482.245 35.0612L482.288 35.5593L484.251 35.3874L484.208 34.8893L484.164 34.3913L482.201 34.5631L482.245 35.0612ZM488.134 34.5457L488.177 35.0438L490.14 34.8719L490.097 34.3738L490.053 33.8757L488.09 34.0476L488.134 34.5457ZM494.023 34.0302L494.066 34.5283L496.029 34.3564L495.986 33.8583L495.942 33.3602L493.979 33.5321L494.023 34.0302ZM499.912 33.5147L499.955 34.0128L501.918 33.8409L501.875 33.3428L501.831 32.8447L499.868 33.0166L499.912 33.5147ZM505.801 32.9992L505.844 33.4972L506.826 33.4113L506.782 32.9132L506.739 32.4151L505.757 32.5011L505.801 32.9992ZM506.782 32.9132L506.826 33.4113C507.259 33.3734 507.69 33.3218 508.119 33.2566L508.044 32.7623L507.969 32.268C507.561 32.33 507.151 32.3791 506.739 32.4151L506.782 32.9132ZM512.918 31.3719L513.115 31.8314C513.513 31.6606 513.907 31.4769 514.295 31.2807L514.069 30.8345L513.843 30.3884C513.474 30.5751 513.1 30.7498 512.721 30.9123L512.918 31.3719ZM514.069 30.8345L514.295 31.2807L515.218 30.8135L514.992 30.3673L514.766 29.9212L513.843 30.3884L514.069 30.8345ZM518.685 28.4986L518.911 28.9447L520.757 28.0103L520.531 27.5642L520.305 27.1181L518.459 28.0525L518.685 28.4986ZM524.224 25.6954L524.45 26.1416L526.296 25.2072L526.07 24.7611L525.845 24.3149L523.998 25.2493L524.224 25.6954ZM529.763 22.8923L529.989 23.3384L531.835 22.4041L531.61 21.9579L531.384 21.5118L529.537 22.4462L529.763 22.8923ZM535.302 20.0892L535.528 20.5353L537.375 19.6009L537.149 19.1548L536.923 18.7087L535.077 19.643L535.302 20.0892ZM540.842 17.286L541.067 17.7322L542.914 16.7978L542.688 16.3517L542.462 15.9055L540.616 16.8399L540.842 17.286ZM546.381 14.4829L546.607 14.929L548.453 13.9946L548.227 13.5485L548.001 13.1024L546.155 14.0368L546.381 14.4829ZM551.92 11.6797L552.146 12.1259L553.992 11.1915L553.766 10.7454L553.541 10.2992L551.694 11.2336L551.92 11.6797ZM557.459 8.87661L557.685 9.32274L559.531 8.38836L559.306 7.94223L559.08 7.4961L557.233 8.43048L557.459 8.87661ZM562.998 6.07347L563.224 6.5196L565.071 5.58522L564.845 5.13909L564.619 4.69296L562.773 5.62734L562.998 6.07347ZM568.538 3.27033L568.763 3.71646L570.61 2.78208L570.384 2.33595L570.158 1.88982L568.312 2.8242L568.538 3.27033ZM574.077 0.467188L574.303 0.913315L575.226 0.446128L575 0L574.774 -0.446128L573.851 0.0210599L574.077 0.467188Z" fill="#a0bce8" />
                  </svg>
                </div>
                <div className="absolute left-[0px] top-[0px] w-[575px] h-[246px] overflow-hidden">
                  <div className="absolute left-[0px] top-[24.6px] w-[575px] h-[221.4px] overflow-hidden">
                    <svg className="absolute left-[0px] top-[0px] w-[575px] h-[221.4px] opacity-[0.6] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 575 221.4" preserveAspectRatio="none" fill="none">
                      <path d="M24.7221 109.024L0 119.757L0 221.4L575 221.4L575 44.1885L538.945 49.238C534.943 49.7984 531.206 51.5577 528.223 54.2842L505.065 75.4576C497.241 82.6108 485.195 82.4168 477.606 75.0153L461.887 59.6851C452.445 50.4771 438.097 48.5152 426.53 54.8506L415.958 60.6408C408.28 64.8463 398.646 61.6097 395.065 53.6211L381.99 24.456C377.193 13.7563 362.526 12.4505 355.914 22.1346L354.841 23.7065C346.275 36.2532 331.341 42.8645 316.294 40.7711L300.618 38.5902C292.401 37.4471 284.332 41.495 280.336 48.7648L253.851 96.9431C249.951 104.037 242.16 108.081 234.114 107.186L199.999 103.393C187.501 102.003 175.076 106.572 166.456 115.728L163.518 118.848C151.223 131.906 134.897 140.455 117.161 143.12L104.906 144.962C100.069 145.689 95.4068 147.297 91.1502 149.705L89.1927 150.813C78.9665 156.6 65.9786 152.367 61.127 141.665L50.9027 119.111C46.3936 109.165 34.7394 104.675 24.7221 109.024Z" fill="#000000" />
                    </svg>
                  </div>
                  <svg className="absolute left-[0px] top-[24.6px] w-[575px] h-[160.92px] block overflow-visible" aria-hidden="true" data-figma="Line" viewBox="0 0 575 160.92" preserveAspectRatio="none" fill="none">
                    <defs>
                      <linearGradient id="line-3-stroke-0" gradientUnits="userSpaceOnUse" x1="2.88" y1="179.11" x2="575" y2="179.11">
                        <stop offset="0" stopColor="#000000" stopOpacity="0.4" />
                        <stop offset="1" stopColor="#000000" />
                      </linearGradient>
                    </defs>
                    <path d="M-0.198441 118.809C-0.451904 118.919 -0.568531 119.213 -0.458935 119.467C-0.349339 119.72 -0.0550218 119.837 0.198441 119.727L0 119.268L-0.198441 118.809ZM575.069 44.5032C575.343 44.4651 575.533 44.2124 575.495 43.9389C575.457 43.6655 575.204 43.4747 574.931 43.5128L575 44.008L575.069 44.5032ZM525.482 56.5587L525.145 56.189L525.482 56.5587ZM531.092 51.8875L531.357 52.3115L531.092 51.8875ZM542.606 48.5263L542.537 48.0311L542.606 48.5263ZM535.427 49.8538L535.584 50.3286L535.427 49.8538ZM470.381 67.6917L470.729 67.333L470.381 67.6917ZM484.428 79.0715L484.249 79.5385L484.428 79.0715ZM512.51 68.3701L512.847 68.7398L512.51 68.3701ZM498.104 79.2917L498.268 79.7642L498.104 79.2917ZM420.433 57.9522L420.193 57.5132L420.433 57.9522ZM432.147 52.2532L432.294 52.7312L432.147 52.2532ZM466.885 64.2962L466.537 64.6548L466.885 64.2962ZM457.128 55.6649L457.397 55.2438L457.128 55.6649ZM392.956 48.7175L393.412 48.5123L392.956 48.7175ZM397.118 56.7232L396.73 57.0392L397.118 56.7232ZM412.281 61.8193L412.399 62.3052L412.281 61.8193ZM356.28 21.532L355.879 21.2331L356.28 21.532ZM382.394 25.2546L381.938 25.4598L382.394 25.2546ZM381.728 23.8023L382.175 23.5791L381.728 23.8023ZM315.44 40.4863L315.509 39.991L315.44 40.4863ZM317.184 40.7192L317.243 40.2226L317.184 40.7192ZM354.364 24.2898L354.771 24.581L354.364 24.2898ZM277.582 53.5538L277.145 53.3122L277.145 53.3122L277.582 53.5538ZM283.255 44.5543L283.62 44.8964L283.255 44.5543ZM306.22 39.2088L306.289 38.7135L306.22 39.2088ZM295.615 38.3631L295.671 38.86L295.615 38.3631ZM226.187 105.87L226.243 105.373L226.187 105.87ZM241.153 106.287L241.274 106.772L241.153 106.287ZM249.435 101.996L249.762 102.374L249.435 101.996ZM167.642 114.051L167.293 113.693L167.642 114.051ZM201.729 103.162L201.674 103.659L201.729 103.162ZM198.274 102.814L198.24 103.313L198.274 102.814ZM114.751 142.896L114.677 142.402L114.751 142.896ZM119.597 142.134L119.685 142.626L119.597 142.134ZM161.836 120.09L162.188 120.444L161.836 120.09ZM90.655 149.373L90.9005 149.809L90.655 149.373ZM91.6705 148.805L91.4314 148.366L91.6705 148.805ZM105.461 144.287L105.387 143.792L105.461 144.287ZM104.311 144.463L104.392 144.956L104.311 144.463ZM60.4099 139.511L59.9548 139.718L60.4099 139.511ZM61.7096 142.262L61.2691 142.498L61.7096 142.262ZM87.9835 150.829L87.7671 150.378L87.9835 150.829ZM33.7817 106.946L33.7547 107.446L33.7817 106.946ZM55.7474 129.268L55.2923 129.475L55.7474 129.268ZM45.3025 111.385L45.6175 110.997L45.3025 111.385ZM0 119.268L0.198441 119.727L14.2367 113.657L14.0382 113.198L13.8398 112.739L-0.198441 118.809L0 119.268ZM55.7474 129.268L55.2923 129.475L59.9548 139.718L60.4099 139.511L60.865 139.304L56.2024 129.061L55.7474 129.268ZM105.461 144.287L105.535 144.781L114.825 143.391L114.751 142.896L114.677 142.402L105.387 143.792L105.461 144.287ZM201.729 103.162L201.674 103.659L226.132 106.367L226.187 105.87L226.243 105.373L201.784 102.665L201.729 103.162ZM257.725 89.5287L258.163 89.7703L278.02 53.7955L277.582 53.5538L277.145 53.3122L257.287 89.2871L257.725 89.5287ZM306.22 39.2088L306.151 39.7041L315.371 40.9815L315.44 40.4863L315.509 39.991L306.289 38.7135L306.22 39.2088ZM382.394 25.2546L381.938 25.4598L392.5 48.9228L392.956 48.7175L393.412 48.5123L382.85 25.0494L382.394 25.2546ZM466.885 64.2962L466.537 64.6548L470.033 68.0504L470.381 67.6917L470.729 67.333L467.233 63.9375L466.885 64.2962ZM512.51 68.3701L512.847 68.7398L525.819 56.9284L525.482 56.5587L525.145 56.189L512.174 68.0004L512.51 68.3701ZM542.606 48.5263L542.675 49.0215L575.069 44.5032L575 44.008L574.931 43.5128L542.537 48.0311L542.606 48.5263ZM525.482 56.5587L525.819 56.9284C528.551 54.4402 529.873 53.2387 531.357 52.3115L531.092 51.8875L530.827 51.4635C529.249 52.4495 527.852 53.7244 525.145 56.189L525.482 56.5587ZM542.606 48.5263L542.537 48.0311C538.911 48.5367 537.038 48.7962 535.271 49.379L535.427 49.8538L535.584 50.3286C537.246 49.7807 539.015 49.532 542.675 49.0215L542.606 48.5263ZM531.092 51.8875L531.357 52.3115C532.682 51.4836 534.101 50.8179 535.584 50.3286L535.427 49.8538L535.271 49.379C533.711 49.8933 532.219 50.5932 530.827 51.4635L531.092 51.8875ZM470.381 67.6917L470.033 68.0504C473.429 71.3491 475.995 73.8415 478.193 75.6911C480.394 77.544 482.254 78.776 484.249 79.5385L484.428 79.0715L484.606 78.6044C482.759 77.8981 480.997 76.7439 478.836 74.926C476.672 73.1047 474.136 70.6417 470.729 67.333L470.381 67.6917ZM512.51 68.3701L512.174 68.0004C508.662 71.1976 506.048 73.5777 503.826 75.3284C501.609 77.0758 499.811 78.1727 497.941 78.8191L498.104 79.2917L498.268 79.7642C500.286 79.0664 502.185 77.8949 504.445 76.1138C506.702 74.336 509.346 71.9274 512.847 68.7398L512.51 68.3701ZM484.428 79.0715L484.249 79.5385C488.75 81.259 493.714 81.3389 498.268 79.7642L498.104 79.2917L497.941 78.8191C493.609 80.317 488.888 80.241 484.606 78.6044L484.428 79.0715ZM420.433 57.9522L420.672 58.3911C426.57 55.1743 429.456 53.6027 432.294 52.7312L432.147 52.2532L432 51.7753C429.042 52.6836 426.051 54.318 420.193 57.5132L420.433 57.9522ZM466.885 64.2962L467.233 63.9375C462.447 59.2885 460.003 56.912 457.397 55.2438L457.128 55.6649L456.858 56.086C459.359 57.6865 461.718 59.9746 466.537 64.6548L466.885 64.2962ZM432.147 52.2532L432.294 52.7312C440.577 50.1874 449.56 51.4142 456.858 56.086L457.128 55.6649L457.397 55.2438C449.852 50.4137 440.565 49.1453 432 51.7753L432.147 52.2532ZM392.956 48.7175L392.5 48.9228C394.431 53.212 395.433 55.4486 396.73 57.0392L397.118 56.7232L397.505 56.4072C396.312 54.9443 395.37 52.8616 393.412 48.5123L392.956 48.7175ZM420.433 57.9522L420.193 57.5132C416.006 59.7973 413.997 60.8881 412.163 61.3335L412.281 61.8193L412.399 62.3052C414.393 61.821 416.543 60.6436 420.672 58.3911L420.433 57.9522ZM397.118 56.7232L396.73 57.0392C400.503 61.6653 406.598 63.7136 412.399 62.3052L412.281 61.8193L412.163 61.3335C406.736 62.651 401.035 60.7349 397.505 56.4072L397.118 56.7232ZM355.366 22.8433L355.779 23.126C356.272 22.4061 356.51 22.0597 356.68 21.8308L356.28 21.532L355.879 21.2331C355.693 21.4822 355.441 21.8507 354.954 22.5606L355.366 22.8433ZM382.394 25.2546L382.85 25.0494C382.497 24.2645 382.314 23.8573 382.175 23.5791L381.728 23.8023L381.28 24.0255C381.408 24.2809 381.58 24.664 381.938 25.4598L382.394 25.2546ZM356.28 21.532L356.68 21.8308C363.138 13.1704 376.458 14.3588 381.28 24.0255L381.728 23.8023L382.175 23.5791C377.02 13.2457 362.781 11.9754 355.879 21.2331L356.28 21.532ZM315.44 40.4863L315.371 40.9815C316.257 41.1042 316.707 41.1666 317.126 41.2158L317.184 40.7192L317.243 40.2226C316.836 40.1749 316.398 40.1143 315.509 39.991L315.44 40.4863ZM355.366 22.8433L354.954 22.5606C354.446 23.3014 354.196 23.6659 353.958 23.9986L354.364 24.2898L354.771 24.581C355.017 24.2379 355.273 23.8632 355.779 23.126L355.366 22.8433ZM317.184 40.7192L317.126 41.2158C331.766 42.935 346.185 36.5637 354.771 24.581L354.364 24.2898L353.958 23.9986C345.584 35.6854 331.522 41.8994 317.243 40.2226L317.184 40.7192ZM277.582 53.5538L278.02 53.7955C280.673 48.9895 281.959 46.6664 283.62 44.8964L283.255 44.5543L282.891 44.2122C281.124 46.0956 279.771 48.5544 277.145 53.3122L277.582 53.5538ZM306.22 39.2088L306.289 38.7135C300.906 37.9677 298.126 37.5788 295.56 37.8662L295.615 38.3631L295.671 38.86C298.083 38.5899 300.714 38.9507 306.151 39.7041L306.22 39.2088ZM283.255 44.5543L283.62 44.8964C286.792 41.5159 291.064 39.3758 295.671 38.86L295.615 38.3631L295.56 37.8662C290.717 38.4084 286.225 40.6583 282.891 44.2122L283.255 44.5543ZM226.187 105.87L226.132 106.367C233.762 107.212 237.704 107.656 241.274 106.772L241.153 106.287L241.033 105.801C237.678 106.632 233.95 106.227 226.243 105.373L226.187 105.87ZM257.725 89.5287L257.287 89.2871C253.54 96.0765 251.721 99.3555 249.108 101.618L249.435 101.996L249.762 102.374C252.543 99.9668 254.453 96.4909 258.163 89.7703L257.725 89.5287ZM241.153 106.287L241.274 106.772C244.41 105.996 247.319 104.488 249.762 102.374L249.435 101.996L249.108 101.618C246.784 103.629 244.017 105.063 241.033 105.801L241.153 106.287ZM165.231 116.55L165.595 116.894C166.805 115.613 167.401 114.983 167.991 114.409L167.642 114.051L167.293 113.693C166.685 114.285 166.073 114.932 164.868 116.207L165.231 116.55ZM201.729 103.162L201.784 102.665C200.041 102.472 199.155 102.374 198.308 102.316L198.274 102.814L198.24 103.313C199.061 103.37 199.922 103.465 201.674 103.659L201.729 103.162ZM167.642 114.051L167.991 114.409C176.038 106.58 187.038 102.545 198.24 103.313L198.274 102.814L198.308 102.316C186.823 101.528 175.545 105.665 167.293 113.693L167.642 114.051ZM114.751 142.896L114.825 143.391C117.263 143.026 118.492 142.842 119.685 142.626L119.597 142.134L119.508 141.642C118.333 141.855 117.121 142.036 114.677 142.402L114.751 142.896ZM165.231 116.55L164.868 116.207C163.17 118.002 162.329 118.893 161.483 119.735L161.836 120.09L162.188 120.444C163.047 119.588 163.901 118.685 165.595 116.894L165.231 116.55ZM119.597 142.134L119.685 142.626C135.777 139.721 150.603 131.983 162.188 120.444L161.836 120.09L161.483 119.735C150.041 131.131 135.4 138.773 119.508 141.642L119.597 142.134ZM90.655 149.373L90.9005 149.809C91.4094 149.522 91.6596 149.381 91.9097 149.245L91.6705 148.805L91.4314 148.366C91.1735 148.507 90.916 148.652 90.4095 148.937L90.655 149.373ZM105.461 144.287L105.387 143.792C104.812 143.878 104.52 143.922 104.23 143.97L104.311 144.463L104.392 144.956C104.673 144.91 104.958 144.868 105.535 144.781L105.461 144.287ZM91.6705 148.805L91.9097 149.245C95.8007 147.125 100.02 145.676 104.392 144.956L104.311 144.463L104.23 143.97C99.7475 144.707 95.4208 146.193 91.4314 148.366L91.6705 148.805ZM60.4099 139.511L59.9548 139.718C60.6105 141.158 60.9483 141.901 61.2691 142.498L61.7096 142.262L62.1501 142.025C61.8488 141.464 61.5275 140.759 60.865 139.304L60.4099 139.511ZM90.655 149.373L90.4095 148.937C89.0164 149.723 88.3411 150.103 87.7671 150.378L87.9835 150.829L88.1998 151.28C88.811 150.986 89.5217 150.586 90.9005 149.809L90.655 149.373ZM61.7096 142.262L61.2691 142.498C66.4551 152.154 78.3188 156.023 88.1998 151.28L87.9835 150.829L87.7671 150.378C78.3681 154.89 67.0831 151.21 62.1501 142.025L61.7096 142.262ZM14.0382 113.198L14.2367 113.657C19.2592 111.485 22.9992 109.869 26.0705 108.824C29.1363 107.781 31.4958 107.324 33.7547 107.446L33.7817 106.946L33.8087 106.447C31.3695 106.315 28.8724 106.815 25.7485 107.877C22.6303 108.938 18.8475 110.574 13.8398 112.739L14.0382 113.198ZM55.7474 129.268L56.2024 129.061C53.9421 124.095 52.235 120.344 50.6344 117.465C49.0309 114.582 47.5145 112.536 45.6175 110.997L45.3025 111.385L44.9875 111.773C46.7443 113.199 48.1867 115.121 49.7604 117.951C51.3369 120.787 53.0253 124.495 55.2923 129.475L55.7474 129.268ZM33.7817 106.946L33.7547 107.446C37.8617 107.667 41.7933 109.182 44.9875 111.773L45.3025 111.385L45.6175 110.997C42.2595 108.273 38.1263 106.68 33.8087 106.447L33.7817 106.946Z" fill="url(#line-3-stroke-0)" />
                    <path d="M-0.198441 118.809C-0.451904 118.919 -0.568531 119.213 -0.458935 119.467C-0.349339 119.72 -0.0550218 119.837 0.198441 119.727L0 119.268L-0.198441 118.809ZM575.069 44.5032C575.343 44.4651 575.533 44.2124 575.495 43.9389C575.457 43.6655 575.204 43.4747 574.931 43.5128L575 44.008L575.069 44.5032ZM525.482 56.5587L525.145 56.189L525.482 56.5587ZM531.092 51.8875L531.357 52.3115L531.092 51.8875ZM542.606 48.5263L542.537 48.0311L542.606 48.5263ZM535.427 49.8538L535.584 50.3286L535.427 49.8538ZM470.381 67.6917L470.729 67.333L470.381 67.6917ZM484.428 79.0715L484.249 79.5385L484.428 79.0715ZM512.51 68.3701L512.847 68.7398L512.51 68.3701ZM498.104 79.2917L498.268 79.7642L498.104 79.2917ZM420.433 57.9522L420.193 57.5132L420.433 57.9522ZM432.147 52.2532L432.294 52.7312L432.147 52.2532ZM466.885 64.2962L466.537 64.6548L466.885 64.2962ZM457.128 55.6649L457.397 55.2438L457.128 55.6649ZM392.956 48.7175L393.412 48.5123L392.956 48.7175ZM397.118 56.7232L396.73 57.0392L397.118 56.7232ZM412.281 61.8193L412.399 62.3052L412.281 61.8193ZM356.28 21.532L355.879 21.2331L356.28 21.532ZM382.394 25.2546L381.938 25.4598L382.394 25.2546ZM381.728 23.8023L382.175 23.5791L381.728 23.8023ZM315.44 40.4863L315.509 39.991L315.44 40.4863ZM317.184 40.7192L317.243 40.2226L317.184 40.7192ZM354.364 24.2898L354.771 24.581L354.364 24.2898ZM277.582 53.5538L277.145 53.3122L277.145 53.3122L277.582 53.5538ZM283.255 44.5543L283.62 44.8964L283.255 44.5543ZM306.22 39.2088L306.289 38.7135L306.22 39.2088ZM295.615 38.3631L295.671 38.86L295.615 38.3631ZM226.187 105.87L226.243 105.373L226.187 105.87ZM241.153 106.287L241.274 106.772L241.153 106.287ZM249.435 101.996L249.762 102.374L249.435 101.996ZM167.642 114.051L167.293 113.693L167.642 114.051ZM201.729 103.162L201.674 103.659L201.729 103.162ZM198.274 102.814L198.24 103.313L198.274 102.814ZM114.751 142.896L114.677 142.402L114.751 142.896ZM119.597 142.134L119.685 142.626L119.597 142.134ZM161.836 120.09L162.188 120.444L161.836 120.09ZM90.655 149.373L90.9005 149.809L90.655 149.373ZM91.6705 148.805L91.4314 148.366L91.6705 148.805ZM105.461 144.287L105.387 143.792L105.461 144.287ZM104.311 144.463L104.392 144.956L104.311 144.463ZM60.4099 139.511L59.9548 139.718L60.4099 139.511ZM61.7096 142.262L61.2691 142.498L61.7096 142.262ZM87.9835 150.829L87.7671 150.378L87.9835 150.829ZM33.7817 106.946L33.7547 107.446L33.7817 106.946ZM55.7474 129.268L55.2923 129.475L55.7474 129.268ZM45.3025 111.385L45.6175 110.997L45.3025 111.385ZM0 119.268L0.198441 119.727L14.2367 113.657L14.0382 113.198L13.8398 112.739L-0.198441 118.809L0 119.268ZM55.7474 129.268L55.2923 129.475L59.9548 139.718L60.4099 139.511L60.865 139.304L56.2024 129.061L55.7474 129.268ZM105.461 144.287L105.535 144.781L114.825 143.391L114.751 142.896L114.677 142.402L105.387 143.792L105.461 144.287ZM201.729 103.162L201.674 103.659L226.132 106.367L226.187 105.87L226.243 105.373L201.784 102.665L201.729 103.162ZM257.725 89.5287L258.163 89.7703L278.02 53.7955L277.582 53.5538L277.145 53.3122L257.287 89.2871L257.725 89.5287ZM306.22 39.2088L306.151 39.7041L315.371 40.9815L315.44 40.4863L315.509 39.991L306.289 38.7135L306.22 39.2088ZM382.394 25.2546L381.938 25.4598L392.5 48.9228L392.956 48.7175L393.412 48.5123L382.85 25.0494L382.394 25.2546ZM466.885 64.2962L466.537 64.6548L470.033 68.0504L470.381 67.6917L470.729 67.333L467.233 63.9375L466.885 64.2962ZM512.51 68.3701L512.847 68.7398L525.819 56.9284L525.482 56.5587L525.145 56.189L512.174 68.0004L512.51 68.3701ZM542.606 48.5263L542.675 49.0215L575.069 44.5032L575 44.008L574.931 43.5128L542.537 48.0311L542.606 48.5263ZM525.482 56.5587L525.819 56.9284C528.551 54.4402 529.873 53.2387 531.357 52.3115L531.092 51.8875L530.827 51.4635C529.249 52.4495 527.852 53.7244 525.145 56.189L525.482 56.5587ZM542.606 48.5263L542.537 48.0311C538.911 48.5367 537.038 48.7962 535.271 49.379L535.427 49.8538L535.584 50.3286C537.246 49.7807 539.015 49.532 542.675 49.0215L542.606 48.5263ZM531.092 51.8875L531.357 52.3115C532.682 51.4836 534.101 50.8179 535.584 50.3286L535.427 49.8538L535.271 49.379C533.711 49.8933 532.219 50.5932 530.827 51.4635L531.092 51.8875ZM470.381 67.6917L470.033 68.0504C473.429 71.3491 475.995 73.8415 478.193 75.6911C480.394 77.544 482.254 78.776 484.249 79.5385L484.428 79.0715L484.606 78.6044C482.759 77.8981 480.997 76.7439 478.836 74.926C476.672 73.1047 474.136 70.6417 470.729 67.333L470.381 67.6917ZM512.51 68.3701L512.174 68.0004C508.662 71.1976 506.048 73.5777 503.826 75.3284C501.609 77.0758 499.811 78.1727 497.941 78.8191L498.104 79.2917L498.268 79.7642C500.286 79.0664 502.185 77.8949 504.445 76.1138C506.702 74.336 509.346 71.9274 512.847 68.7398L512.51 68.3701ZM484.428 79.0715L484.249 79.5385C488.75 81.259 493.714 81.3389 498.268 79.7642L498.104 79.2917L497.941 78.8191C493.609 80.317 488.888 80.241 484.606 78.6044L484.428 79.0715ZM420.433 57.9522L420.672 58.3911C426.57 55.1743 429.456 53.6027 432.294 52.7312L432.147 52.2532L432 51.7753C429.042 52.6836 426.051 54.318 420.193 57.5132L420.433 57.9522ZM466.885 64.2962L467.233 63.9375C462.447 59.2885 460.003 56.912 457.397 55.2438L457.128 55.6649L456.858 56.086C459.359 57.6865 461.718 59.9746 466.537 64.6548L466.885 64.2962ZM432.147 52.2532L432.294 52.7312C440.577 50.1874 449.56 51.4142 456.858 56.086L457.128 55.6649L457.397 55.2438C449.852 50.4137 440.565 49.1453 432 51.7753L432.147 52.2532ZM392.956 48.7175L392.5 48.9228C394.431 53.212 395.433 55.4486 396.73 57.0392L397.118 56.7232L397.505 56.4072C396.312 54.9443 395.37 52.8616 393.412 48.5123L392.956 48.7175ZM420.433 57.9522L420.193 57.5132C416.006 59.7973 413.997 60.8881 412.163 61.3335L412.281 61.8193L412.399 62.3052C414.393 61.821 416.543 60.6436 420.672 58.3911L420.433 57.9522ZM397.118 56.7232L396.73 57.0392C400.503 61.6653 406.598 63.7136 412.399 62.3052L412.281 61.8193L412.163 61.3335C406.736 62.651 401.035 60.7349 397.505 56.4072L397.118 56.7232ZM355.366 22.8433L355.779 23.126C356.272 22.4061 356.51 22.0597 356.68 21.8308L356.28 21.532L355.879 21.2331C355.693 21.4822 355.441 21.8507 354.954 22.5606L355.366 22.8433ZM382.394 25.2546L382.85 25.0494C382.497 24.2645 382.314 23.8573 382.175 23.5791L381.728 23.8023L381.28 24.0255C381.408 24.2809 381.58 24.664 381.938 25.4598L382.394 25.2546ZM356.28 21.532L356.68 21.8308C363.138 13.1704 376.458 14.3588 381.28 24.0255L381.728 23.8023L382.175 23.5791C377.02 13.2457 362.781 11.9754 355.879 21.2331L356.28 21.532ZM315.44 40.4863L315.371 40.9815C316.257 41.1042 316.707 41.1666 317.126 41.2158L317.184 40.7192L317.243 40.2226C316.836 40.1749 316.398 40.1143 315.509 39.991L315.44 40.4863ZM355.366 22.8433L354.954 22.5606C354.446 23.3014 354.196 23.6659 353.958 23.9986L354.364 24.2898L354.771 24.581C355.017 24.2379 355.273 23.8632 355.779 23.126L355.366 22.8433ZM317.184 40.7192L317.126 41.2158C331.766 42.935 346.185 36.5637 354.771 24.581L354.364 24.2898L353.958 23.9986C345.584 35.6854 331.522 41.8994 317.243 40.2226L317.184 40.7192ZM277.582 53.5538L278.02 53.7955C280.673 48.9895 281.959 46.6664 283.62 44.8964L283.255 44.5543L282.891 44.2122C281.124 46.0956 279.771 48.5544 277.145 53.3122L277.582 53.5538ZM306.22 39.2088L306.289 38.7135C300.906 37.9677 298.126 37.5788 295.56 37.8662L295.615 38.3631L295.671 38.86C298.083 38.5899 300.714 38.9507 306.151 39.7041L306.22 39.2088ZM283.255 44.5543L283.62 44.8964C286.792 41.5159 291.064 39.3758 295.671 38.86L295.615 38.3631L295.56 37.8662C290.717 38.4084 286.225 40.6583 282.891 44.2122L283.255 44.5543ZM226.187 105.87L226.132 106.367C233.762 107.212 237.704 107.656 241.274 106.772L241.153 106.287L241.033 105.801C237.678 106.632 233.95 106.227 226.243 105.373L226.187 105.87ZM257.725 89.5287L257.287 89.2871C253.54 96.0765 251.721 99.3555 249.108 101.618L249.435 101.996L249.762 102.374C252.543 99.9668 254.453 96.4909 258.163 89.7703L257.725 89.5287ZM241.153 106.287L241.274 106.772C244.41 105.996 247.319 104.488 249.762 102.374L249.435 101.996L249.108 101.618C246.784 103.629 244.017 105.063 241.033 105.801L241.153 106.287ZM165.231 116.55L165.595 116.894C166.805 115.613 167.401 114.983 167.991 114.409L167.642 114.051L167.293 113.693C166.685 114.285 166.073 114.932 164.868 116.207L165.231 116.55ZM201.729 103.162L201.784 102.665C200.041 102.472 199.155 102.374 198.308 102.316L198.274 102.814L198.24 103.313C199.061 103.37 199.922 103.465 201.674 103.659L201.729 103.162ZM167.642 114.051L167.991 114.409C176.038 106.58 187.038 102.545 198.24 103.313L198.274 102.814L198.308 102.316C186.823 101.528 175.545 105.665 167.293 113.693L167.642 114.051ZM114.751 142.896L114.825 143.391C117.263 143.026 118.492 142.842 119.685 142.626L119.597 142.134L119.508 141.642C118.333 141.855 117.121 142.036 114.677 142.402L114.751 142.896ZM165.231 116.55L164.868 116.207C163.17 118.002 162.329 118.893 161.483 119.735L161.836 120.09L162.188 120.444C163.047 119.588 163.901 118.685 165.595 116.894L165.231 116.55ZM119.597 142.134L119.685 142.626C135.777 139.721 150.603 131.983 162.188 120.444L161.836 120.09L161.483 119.735C150.041 131.131 135.4 138.773 119.508 141.642L119.597 142.134ZM90.655 149.373L90.9005 149.809C91.4094 149.522 91.6596 149.381 91.9097 149.245L91.6705 148.805L91.4314 148.366C91.1735 148.507 90.916 148.652 90.4095 148.937L90.655 149.373ZM105.461 144.287L105.387 143.792C104.812 143.878 104.52 143.922 104.23 143.97L104.311 144.463L104.392 144.956C104.673 144.91 104.958 144.868 105.535 144.781L105.461 144.287ZM91.6705 148.805L91.9097 149.245C95.8007 147.125 100.02 145.676 104.392 144.956L104.311 144.463L104.23 143.97C99.7475 144.707 95.4208 146.193 91.4314 148.366L91.6705 148.805ZM60.4099 139.511L59.9548 139.718C60.6105 141.158 60.9483 141.901 61.2691 142.498L61.7096 142.262L62.1501 142.025C61.8488 141.464 61.5275 140.759 60.865 139.304L60.4099 139.511ZM90.655 149.373L90.4095 148.937C89.0164 149.723 88.3411 150.103 87.7671 150.378L87.9835 150.829L88.1998 151.28C88.811 150.986 89.5217 150.586 90.9005 149.809L90.655 149.373ZM61.7096 142.262L61.2691 142.498C66.4551 152.154 78.3188 156.023 88.1998 151.28L87.9835 150.829L87.7671 150.378C78.3681 154.89 67.0831 151.21 62.1501 142.025L61.7096 142.262ZM14.0382 113.198L14.2367 113.657C19.2592 111.485 22.9992 109.869 26.0705 108.824C29.1363 107.781 31.4958 107.324 33.7547 107.446L33.7817 106.946L33.8087 106.447C31.3695 106.315 28.8724 106.815 25.7485 107.877C22.6303 108.938 18.8475 110.574 13.8398 112.739L14.0382 113.198ZM55.7474 129.268L56.2024 129.061C53.9421 124.095 52.235 120.344 50.6344 117.465C49.0309 114.582 47.5145 112.536 45.6175 110.997L45.3025 111.385L44.9875 111.773C46.7443 113.199 48.1867 115.121 49.7604 117.951C51.3369 120.787 53.0253 124.495 55.2923 129.475L55.7474 129.268ZM33.7817 106.946L33.7547 107.446C37.8617 107.667 41.7933 109.182 44.9875 111.773L45.3025 111.385L45.6175 110.997C42.2595 108.273 38.1263 106.68 33.8087 106.447L33.7817 106.946Z" fill="#000000" />
                  </svg>
                </div>
              </div>
              <div className="absolute left-[0px] top-[230px] w-[575px] h-[16px] flex items-center overflow-hidden">
                {bottomText.map((item, i) => (
                  <span key={i} className="flex-1 min-w-0 m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-center text-[rgba(0,_0,_0,_0.4)]">{item}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="flex-1 min-w-0 h-[330px] flex flex-col gap-[16px] p-[24px] bg-[#f9f9fa] rounded-[20px] overflow-hidden">
          <div className="self-stretch flex flex-col justify-center rounded-[12px] overflow-hidden">
            <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-semibold leading-[20px] text-[#000000]">{text}</p>
          </div>
          <div className="self-stretch flex-1 min-h-0 flex gap-[16px] overflow-hidden">
            <div className="self-stretch flex flex-col py-[8px] px-[0px] justify-between rounded-[12px] overflow-hidden">
              <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-[#000000]">{text}</p>
              <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-[#000000]">{text2}</p>
              <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-[#000000]">{text3}</p>
              <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-[#000000]">{text4}</p>
              <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-[#000000]">{text5}</p>
              <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-[#000000]">{text6}</p>
            </div>
            <div className="w-[80px] self-stretch flex flex-col gap-[8px] overflow-hidden">
              <div className="self-stretch flex-1 min-h-0 flex gap-[2px] py-[16px] px-[0px] items-center overflow-hidden">
                <div className="flex-1 min-w-0 self-stretch bg-[#000000] rounded-[80px]" aria-hidden="true" data-figma="Rectangle" />
                <div className="flex-1 min-w-0 self-stretch bg-[rgba(0,_0,_0,_0.4)] rounded-[80px]" aria-hidden="true" data-figma="Rectangle" />
                <div className="flex-1 min-w-0 self-stretch bg-[rgba(0,_0,_0,_0.1)] rounded-[80px]" aria-hidden="true" data-figma="Rectangle" />
                <div className="flex-1 min-w-0 self-stretch bg-[#000000] rounded-[80px] opacity-[0]" aria-hidden="true" data-figma="Rectangle" />
                <div className="flex-1 min-w-0 self-stretch bg-[#000000] rounded-[80px] opacity-[0]" aria-hidden="true" data-figma="Rectangle" />
                <div className="flex-1 min-w-0 self-stretch bg-[#000000] rounded-[80px] opacity-[0]" aria-hidden="true" data-figma="Rectangle" />
                <div className="flex-1 min-w-0 self-stretch bg-[#000000] rounded-[80px] opacity-[0]" aria-hidden="true" data-figma="Rectangle" />
              </div>
              <div className="self-stretch flex-1 min-h-0 flex gap-[2px] py-[16px] px-[0px] items-center overflow-hidden">
                <div className="flex-1 min-w-0 self-stretch bg-[#000000] rounded-[80px]" aria-hidden="true" data-figma="Rectangle" />
                <div className="flex-1 min-w-0 self-stretch bg-[rgba(0,_0,_0,_0.4)] rounded-[80px]" aria-hidden="true" data-figma="Rectangle" />
                <div className="flex-1 min-w-0 self-stretch bg-[rgba(0,_0,_0,_0.1)] rounded-[80px]" aria-hidden="true" data-figma="Rectangle" />
                <div className="flex-1 min-w-0 self-stretch bg-[#000000] rounded-[80px] opacity-[0]" aria-hidden="true" data-figma="Rectangle" />
              </div>
              <div className="self-stretch flex-1 min-h-0 flex gap-[2px] py-[16px] px-[0px] items-center overflow-hidden">
                <div className="flex-1 min-w-0 self-stretch bg-[#000000] rounded-[80px]" aria-hidden="true" data-figma="Rectangle" />
                <div className="flex-1 min-w-0 self-stretch bg-[rgba(0,_0,_0,_0.4)] rounded-[80px]" aria-hidden="true" data-figma="Rectangle" />
                <div className="flex-1 min-w-0 self-stretch bg-[rgba(0,_0,_0,_0.1)] rounded-[80px]" aria-hidden="true" data-figma="Rectangle" />
                <div className="flex-1 min-w-0 self-stretch bg-[#000000] rounded-[80px] opacity-[0]" aria-hidden="true" data-figma="Rectangle" />
                <div className="flex-1 min-w-0 self-stretch bg-[#000000] rounded-[80px] opacity-[0]" aria-hidden="true" data-figma="Rectangle" />
                <div className="flex-1 min-w-0 self-stretch bg-[#000000] rounded-[80px] opacity-[0]" aria-hidden="true" data-figma="Rectangle" />
              </div>
              <div className="self-stretch flex-1 min-h-0 flex gap-[2px] py-[16px] px-[0px] items-center overflow-hidden">
                <div className="flex-1 min-w-0 self-stretch bg-[#000000] rounded-[80px]" aria-hidden="true" data-figma="Rectangle" />
                <div className="flex-1 min-w-0 self-stretch bg-[rgba(0,_0,_0,_0.4)] rounded-[80px]" aria-hidden="true" data-figma="Rectangle" />
                <div className="flex-1 min-w-0 self-stretch bg-[rgba(0,_0,_0,_0.1)] rounded-[80px]" aria-hidden="true" data-figma="Rectangle" />
              </div>
              <div className="self-stretch flex-1 min-h-0 flex gap-[2px] py-[16px] px-[0px] items-center overflow-hidden">
                <div className="flex-1 min-w-0 self-stretch bg-[#000000] rounded-[80px]" aria-hidden="true" data-figma="Rectangle" />
                <div className="flex-1 min-w-0 self-stretch bg-[rgba(0,_0,_0,_0.4)] rounded-[80px]" aria-hidden="true" data-figma="Rectangle" />
                <div className="flex-1 min-w-0 self-stretch bg-[rgba(0,_0,_0,_0.1)] rounded-[80px]" aria-hidden="true" data-figma="Rectangle" />
                <div className="flex-1 min-w-0 self-stretch bg-[#000000] rounded-[80px] opacity-[0]" aria-hidden="true" data-figma="Rectangle" />
                <div className="flex-1 min-w-0 self-stretch bg-[#000000] rounded-[80px] opacity-[0]" aria-hidden="true" data-figma="Rectangle" />
                <div className="flex-1 min-w-0 self-stretch bg-[#000000] rounded-[80px] opacity-[0]" aria-hidden="true" data-figma="Rectangle" />
                <div className="flex-1 min-w-0 self-stretch bg-[#000000] rounded-[80px] opacity-[0]" aria-hidden="true" data-figma="Rectangle" />
                <div className="flex-1 min-w-0 self-stretch bg-[#000000] rounded-[80px] opacity-[0]" aria-hidden="true" data-figma="Rectangle" />
              </div>
              <div className="self-stretch flex-1 min-h-0 flex gap-[2px] py-[16px] px-[0px] items-center overflow-hidden">
                <div className="flex-1 min-w-0 self-stretch bg-[#000000] rounded-[80px]" aria-hidden="true" data-figma="Rectangle" />
                <div className="flex-1 min-w-0 self-stretch bg-[rgba(0,_0,_0,_0.4)] rounded-[80px]" aria-hidden="true" data-figma="Rectangle" />
                <div className="flex-1 min-w-0 self-stretch bg-[rgba(0,_0,_0,_0.1)] rounded-[80px]" aria-hidden="true" data-figma="Rectangle" />
                <div className="flex-1 min-w-0 self-stretch bg-[#000000] rounded-[80px] opacity-[0]" aria-hidden="true" data-figma="Rectangle" />
                <div className="flex-1 min-w-0 self-stretch bg-[#000000] rounded-[80px] opacity-[0]" aria-hidden="true" data-figma="Rectangle" />
              </div>
            </div>
          </div>
        </div>
        <div className="flex-1 min-w-0 h-[280px] flex flex-col gap-[16px] p-[24px] bg-[#f9f9fa] rounded-[20px] overflow-hidden">
          <div className="self-stretch flex flex-col justify-center rounded-[12px] overflow-hidden">
            <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-semibold leading-[20px] text-[#000000]">{text}</p>
          </div>
          <div className="self-stretch flex-1 min-h-0 flex gap-[16px] overflow-hidden">
            <div className="self-stretch flex flex-col justify-between items-end overflow-hidden">
              {leftText2.map((item, i) => (
                <p key={i} className="self-stretch flex-1 min-h-0 m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-right text-[rgba(0,_0,_0,_0.4)]">{item}</p>
              ))}
            </div>
            <div className="flex-1 min-w-0 self-stretch flex flex-col relative overflow-hidden">
              <div className="self-stretch flex-1 min-h-0 flex flex-col gap-[8px] pt-[16px] pr-[0px] pb-[28px] pl-[0px] justify-between" data-figma="Horizontal Line" />
              <div className="absolute left-[0px] top-[0px] w-[345px] h-[196px] flex gap-[8px] pt-[0px] pr-[0px] pb-[28px] pl-[0px] justify-between items-end overflow-hidden">
                <div className="flex-1 min-w-0 self-stretch flex flex-col justify-end items-center relative overflow-hidden">
                  <div className="self-stretch flex-1 min-h-0 bg-[#a0bce8] rounded-[8px_8px_0px_0px] opacity-[0]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="self-stretch flex-1 min-h-0 bg-[#a0bce8] opacity-[0]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="self-stretch flex-1 min-h-0 bg-[#a0bce8] opacity-[0]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="self-stretch flex-1 min-h-0 bg-[#a0bce8] opacity-[0]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="self-stretch flex-1 min-h-0 bg-[#a0bce8] rounded-[8px_8px_0px_0px]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="self-stretch flex-1 min-h-0 bg-[#a0bce8]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="self-stretch flex-1 min-h-0 bg-[#a0bce8]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="self-stretch flex-1 min-h-0 bg-[#a0bce8] rounded-[0px_0px_8px_8px]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="absolute left-[13px] top-[52px] w-[33px] h-[16px] flex items-center bg-[linear-gradient(rgba(255,_255,_255,_0.1),_rgba(255,_255,_255,_0.1)),_rgba(0,_0,_0,_0.8)] rounded-[12px] opacity-[0] overflow-hidden">
                    <div className="flex flex-col gap-[8px] justify-center rounded-[12px] overflow-hidden">
                      <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-[#ffffff]">{text}</p>
                    </div>
                  </div>
                </div>
                <div className="flex-1 min-w-0 self-stretch flex flex-col justify-end items-center relative overflow-hidden">
                  <div className="self-stretch flex-1 min-h-0 bg-[#6be6d3] rounded-[8px_8px_0px_0px] opacity-[0]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="self-stretch flex-1 min-h-0 bg-[#6be6d3] rounded-[8px_8px_0px_0px]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="self-stretch flex-1 min-h-0 bg-[#6be6d3]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="self-stretch flex-1 min-h-0 bg-[#6be6d3]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="self-stretch flex-1 min-h-0 bg-[#6be6d3]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="self-stretch flex-1 min-h-0 bg-[#6be6d3]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="self-stretch flex-1 min-h-0 bg-[#6be6d3]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="self-stretch flex-1 min-h-0 bg-[#6be6d3] rounded-[0px_0px_8px_8px]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="absolute left-[13px] top-[-8px] w-[33px] h-[16px] flex items-center bg-[linear-gradient(rgba(255,_255,_255,_0.1),_rgba(255,_255,_255,_0.1)),_rgba(0,_0,_0,_0.8)] rounded-[12px] opacity-[0] overflow-hidden">
                    <div className="flex flex-col gap-[8px] justify-center rounded-[12px] overflow-hidden">
                      <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-[#ffffff]">{text}</p>
                    </div>
                  </div>
                </div>
                <div className="flex-1 min-w-0 self-stretch flex flex-col justify-end items-center relative overflow-hidden">
                  <div className="self-stretch flex-1 min-h-0 bg-[#000000] rounded-[8px_8px_0px_0px] opacity-[0]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="self-stretch flex-1 min-h-0 bg-[#000000] opacity-[0]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="self-stretch flex-1 min-h-0 bg-[#000000] opacity-[0]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="self-stretch flex-1 min-h-0 bg-[#000000] rounded-[8px_8px_0px_0px]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="self-stretch flex-1 min-h-0 bg-[#000000]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="self-stretch flex-1 min-h-0 bg-[#000000]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="self-stretch flex-1 min-h-0 bg-[#000000]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="self-stretch flex-1 min-h-0 bg-[#000000] rounded-[0px_0px_8px_8px]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="absolute left-[13px] top-[32px] w-[33px] h-[16px] flex items-center bg-[linear-gradient(rgba(255,_255,_255,_0.1),_rgba(255,_255,_255,_0.1)),_rgba(0,_0,_0,_0.8)] rounded-[12px] opacity-[0] overflow-hidden">
                    <div className="flex flex-col gap-[8px] justify-center rounded-[12px] overflow-hidden">
                      <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-[#ffffff]">{text}</p>
                    </div>
                  </div>
                </div>
                <div className="flex-1 min-w-0 self-stretch flex flex-col pt-[16px] pr-[0px] pb-[0px] pl-[0px] justify-end items-center relative overflow-hidden">
                  <div className="self-stretch flex-1 min-h-0 bg-[#33d1ff] rounded-[8px_8px_0px_0px]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="self-stretch flex-1 min-h-0 bg-[#33d1ff]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="self-stretch flex-1 min-h-0 bg-[#33d1ff]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="self-stretch flex-1 min-h-0 bg-[#33d1ff]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="self-stretch flex-1 min-h-0 bg-[#33d1ff]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="self-stretch flex-1 min-h-0 bg-[#33d1ff]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="self-stretch flex-1 min-h-0 bg-[#33d1ff]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="self-stretch flex-1 min-h-0 bg-[#33d1ff] rounded-[0px_0px_8px_8px]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="absolute left-[12.5px] top-[-28px] w-[33px] h-[16px] flex items-center bg-[linear-gradient(rgba(255,_255,_255,_0.1),_rgba(255,_255,_255,_0.1)),_rgba(0,_0,_0,_0.8)] rounded-[12px] opacity-[0] overflow-hidden">
                    <div className="flex flex-col gap-[8px] justify-center rounded-[12px] overflow-hidden">
                      <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-[#ffffff]">{text}</p>
                    </div>
                  </div>
                </div>
                <div className="flex-1 min-w-0 self-stretch flex flex-col justify-end items-center relative overflow-hidden">
                  <div className="self-stretch flex-1 min-h-0 bg-[#b899eb] rounded-[8px_8px_0px_0px] opacity-[0]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="self-stretch flex-1 min-h-0 bg-[#b899eb] opacity-[0]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="self-stretch flex-1 min-h-0 bg-[#b899eb] opacity-[0]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="self-stretch flex-1 min-h-0 bg-[#b899eb] opacity-[0]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="self-stretch flex-1 min-h-0 bg-[#b899eb] opacity-[0]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="self-stretch flex-1 min-h-0 bg-[#b899eb] rounded-[8px_8px_0px_0px]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="self-stretch flex-1 min-h-0 bg-[#b899eb]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="self-stretch flex-1 min-h-0 bg-[#b899eb] rounded-[0px_0px_8px_8px]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="absolute left-[14px] top-[72px] w-[31px] h-[16px] flex items-center bg-[linear-gradient(rgba(255,_255,_255,_0.1),_rgba(255,_255,_255,_0.1)),_rgba(0,_0,_0,_0.8)] rounded-[12px] opacity-[0] overflow-hidden">
                    <div className="flex flex-col gap-[8px] justify-center rounded-[12px] overflow-hidden">
                      <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-[#ffffff]">{text}</p>
                    </div>
                  </div>
                </div>
                <div className="flex-1 min-w-0 self-stretch flex flex-col justify-end items-center relative overflow-hidden">
                  <div className="self-stretch flex-1 min-h-0 bg-[#71dd8c] rounded-[8px_8px_0px_0px] opacity-[0]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="self-stretch flex-1 min-h-0 bg-[#71dd8c] opacity-[0]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="self-stretch flex-1 min-h-0 bg-[#71dd8c] rounded-[8px_8px_0px_0px]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="self-stretch flex-1 min-h-0 bg-[#71dd8c]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="self-stretch flex-1 min-h-0 bg-[#71dd8c]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="self-stretch flex-1 min-h-0 bg-[#71dd8c]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="self-stretch flex-1 min-h-0 bg-[#71dd8c]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="self-stretch flex-1 min-h-0 bg-[#71dd8c] rounded-[0px_0px_8px_8px]" aria-hidden="true" data-figma="Rectangle" />
                  <div className="absolute left-[13px] top-[12px] w-[33px] h-[16px] flex items-center bg-[linear-gradient(rgba(255,_255,_255,_0.1),_rgba(255,_255,_255,_0.1)),_rgba(0,_0,_0,_0.8)] rounded-[12px] opacity-[0] overflow-hidden">
                    <div className="flex flex-col gap-[8px] justify-center rounded-[12px] overflow-hidden">
                      <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-[#ffffff]">{text}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute left-[0px] top-[180px] w-[345px] h-[16px] flex items-center overflow-hidden">
                {bottomText2.map((item, i) => (
                  <span key={i} className="flex-1 min-w-0 m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-center text-[rgba(0,_0,_0,_0.4)]">{item}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="flex-1 min-w-0 h-[280px] flex flex-col gap-[16px] p-[24px] bg-[#f9f9fa] rounded-[20px] overflow-hidden">
          <div className="self-stretch flex flex-col justify-center rounded-[12px] overflow-hidden">
            <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-semibold leading-[20px] text-[#000000]">{text}</p>
          </div>
          <div className="self-stretch flex-1 min-h-0 flex gap-[40px] py-[0px] px-[20px] items-center overflow-hidden">
            <ul className="w-[120px] h-[120px] relative overflow-hidden list-none m-0 p-0">
              <li className="absolute left-[45.69px] top-[0px] w-[74.3px] h-[119.97px] overflow-hidden">
                <div className="absolute left-[0px] top-[0px] w-[74.3px] h-[119.97px] overflow-hidden">
                  <svg className="absolute left-[0px] top-[0px] w-[74.3px] h-[119.97px] block overflow-visible" aria-hidden="true" data-figma="Subtract" viewBox="0 0 74.3 119.97" preserveAspectRatio="none" fill="none">
                    <defs>
                      <linearGradient id="subtract-fill-0" gradientUnits="userSpaceOnUse" x1="37.15" y1="0" x2="37.15" y2="119.97">
                        <stop offset="0" stopColor="#000000" />
                        <stop offset="1" stopColor="#1c1c1c" stopOpacity="0.6" />
                        <stop offset="1" stopColor="#000000" stopOpacity="0.6" />
                      </linearGradient>
                    </defs>
                    <path d="M0.793725 115.29C0.358215 116.916 1.34346 118.589 2.99637 118.904C6.65729 119.602 10.4362 119.967 14.3004 119.967C47.4375 119.967 74.3004 93.1044 74.3004 59.9673C74.3004 28.5463 50.1478 2.76649 19.3954 0.180577C17.706 0.0385196 16.3004 1.40452 16.3004 3.09986L16.3004 27.2239C16.3004 28.8042 17.531 30.0973 19.0914 30.3478C33.3826 32.6415 44.3004 45.0294 44.3004 59.9673C44.3004 76.5358 30.8689 89.9673 14.3004 89.9673C13.0475 89.9673 11.8126 89.8905 10.6 89.7413C9.00575 89.5452 7.44225 90.4777 7.02651 92.0293L0.793725 115.29Z" fillRule="evenodd" clipRule="evenodd" fill="url(#subtract-fill-0)" />
                    <path d="M0.793725 115.29C0.358215 116.916 1.34346 118.589 2.99637 118.904C6.65729 119.602 10.4362 119.967 14.3004 119.967C47.4375 119.967 74.3004 93.1044 74.3004 59.9673C74.3004 28.5463 50.1478 2.76649 19.3954 0.180577C17.706 0.0385196 16.3004 1.40452 16.3004 3.09986L16.3004 27.2239C16.3004 28.8042 17.531 30.0973 19.0914 30.3478C33.3826 32.6415 44.3004 45.0294 44.3004 59.9673C44.3004 76.5358 30.8689 89.9673 14.3004 89.9673C13.0475 89.9673 11.8126 89.8905 10.6 89.7413C9.00575 89.5452 7.44225 90.4777 7.02651 92.0293L0.793725 115.29Z" fillRule="evenodd" clipRule="evenodd" fill="#000000" />
                  </svg>
                </div>
                <div className="absolute left-[40.31px] top-[52px] w-[32px] h-[16px] flex items-center bg-[linear-gradient(rgba(255,_255,_255,_0.1),_rgba(255,_255,_255,_0.1)),_rgba(0,_0,_0,_0.8)] rounded-[12px] opacity-[0] overflow-hidden">
                  <div className="flex flex-col gap-[8px] justify-center rounded-[12px] overflow-hidden">
                    <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-[#ffffff]">{text}</p>
                  </div>
                </div>
              </li>
              <li className="absolute left-[0.16px] top-[45px] w-[51.53px] h-[73.19px] overflow-hidden">
                <div className="absolute left-[0px] top-[0px] w-[51.53px] h-[73.19px] overflow-hidden">
                  <svg className="absolute left-[0px] top-[0px] w-[51.53px] h-[73.19px] block overflow-visible" aria-hidden="true" data-figma="Subtract" viewBox="0 0 51.53 73.19" preserveAspectRatio="none" fill="none">
                    <path d="M0 15.4084C0 11.4754 0.378417 7.6308 1.10083 3.90899C1.5226 1.73604 3.73336 0.465278 5.87145 1.03818L27.1374 6.73638C29.2638 7.30614 30.5018 9.4875 30.2304 11.6721C30.0783 12.8962 30 14.1431 30 15.4084C30 27.6589 37.3428 38.1944 47.8674 42.8538C49.8535 43.7331 51.084 45.8716 50.5218 47.9696L44.8124 69.2773C44.2359 71.4287 42.0062 72.7072 39.9075 71.9615C16.652 63.6987 0 41.4982 0 15.4084Z" fillRule="evenodd" clipRule="evenodd" fill="#33d1ff" />
                  </svg>
                </div>
                <div className="absolute left-[7.84px] top-[29px] w-[35px] h-[16px] flex items-center bg-[linear-gradient(rgba(255,_255,_255,_0.1),_rgba(255,_255,_255,_0.1)),_rgba(0,_0,_0,_0.8)] rounded-[12px] opacity-[0] overflow-hidden">
                  <div className="flex flex-col gap-[8px] justify-center rounded-[12px] overflow-hidden">
                    <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-[#ffffff]">{text}</p>
                  </div>
                </div>
              </li>
              <li className="absolute left-[2.89px] top-[8px] w-[42.27px] h-[42.3px] overflow-hidden">
                <div className="absolute left-[0px] top-[0px] w-[42.27px] h-[42.3px] overflow-hidden">
                  <svg className="absolute left-[0px] top-[0px] w-[42.27px] h-[42.3px] block overflow-visible" aria-hidden="true" data-figma="Subtract" viewBox="0 0 42.27 42.3" preserveAspectRatio="none" fill="none">
                    <path d="M29.2745 3.47995C28.1663 1.5606 25.7001 0.897337 23.8648 2.13975C13.6899 9.02778 5.74189 18.9569 1.32581 30.6222C0.526588 32.7334 1.80409 35.0113 3.98458 35.5956L25.3831 41.3293C27.4236 41.876 29.5124 40.726 30.4315 38.8239C32.4425 34.6627 35.3861 31.0366 38.9911 28.2169C40.7211 26.8638 41.3825 24.4517 40.2843 22.5496L29.2745 3.47995Z" fillRule="evenodd" clipRule="evenodd" fill="#71dd8c" />
                  </svg>
                </div>
                <div className="absolute left-[4.11px] top-[13px] w-[32px] h-[16px] flex items-center bg-[linear-gradient(rgba(255,_255,_255,_0.1),_rgba(255,_255,_255,_0.1)),_rgba(0,_0,_0,_0.8)] rounded-[12px] opacity-[0] overflow-hidden">
                  <div className="flex flex-col gap-[8px] justify-center rounded-[12px] overflow-hidden">
                    <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-[#ffffff]">{text}</p>
                  </div>
                </div>
              </li>
              <li className="absolute left-[31.44px] top-[0px] w-[28.45px] h-[33.17px] overflow-hidden">
                <div className="absolute left-[0px] top-[0px] w-[28.45px] h-[33.17px] overflow-hidden">
                  <svg className="absolute left-[0px] top-[0px] w-[28.45px] h-[33.17px] block overflow-visible" aria-hidden="true" data-figma="Subtract" viewBox="0 0 28.45 33.17" preserveAspectRatio="none" fill="none">
                    <path d="M13.1298 29.9016C14.1888 31.7359 16.4872 32.3975 18.4851 31.6943C20.3957 31.0218 22.3949 30.5372 24.4604 30.2628C26.6503 29.9719 28.4489 28.2091 28.4489 26L28.4489 4C28.4489 1.79086 26.6559 -0.0139506 24.4515 0.131047C17.0883 0.615375 10.0879 2.42797 3.68761 5.33149C1.63468 6.26281 0.931352 8.77325 2.05851 10.7255L13.1298 29.9016Z" fillRule="evenodd" clipRule="evenodd" fill="#a0bce8" />
                  </svg>
                </div>
                <div className="absolute left-[1.06px] top-[9px] w-[31px] h-[16px] flex items-center bg-[linear-gradient(rgba(255,_255,_255,_0.1),_rgba(255,_255,_255,_0.1)),_rgba(0,_0,_0,_0.8)] rounded-[12px] opacity-[0] overflow-hidden">
                  <div className="flex flex-col gap-[8px] justify-center rounded-[12px] overflow-hidden">
                    <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-[#ffffff]">{text}</p>
                  </div>
                </div>
              </li>
            </ul>
            <ul className="flex-1 min-w-0 flex flex-col gap-[12px] rounded-[16px] overflow-hidden list-none m-0 p-0">
              {card.map((item, i) => (
                <li key={i} className="self-stretch flex flex-wrap gap-[48px] justify-between items-center rounded-[12px] overflow-hidden">
                  <div className="flex pt-[2px] pr-[8px] pb-[2px] pl-[4px] items-center rounded-[8px] overflow-hidden">
                    <div className="w-[12px] h-[12px] relative overflow-hidden">
                      <svg className="absolute left-[3.75px] top-[3.75px] w-[4.5px] h-[4.5px] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 4.5 4.5" preserveAspectRatio="none" fill="none">
                        <path d="M4.5 2.25C4.5 3.49264 3.49264 4.5 2.25 4.5C1.00736 4.5 0 3.49264 0 2.25C0 1.00736 1.00736 0 2.25 0C3.49264 0 4.5 1.00736 4.5 2.25Z" fill="#000000" />
                      </svg>
                    </div>
                    <span className="m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-[#000000]">{item.tag}</span>
                  </div>
                  <div className="flex flex-col justify-center rounded-[12px] overflow-hidden">
                    <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-[#000000]">{item.change}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex-1 min-w-0 h-[280px] flex flex-col gap-[16px] p-[24px] bg-[#f9f9fa] rounded-[20px] overflow-hidden">
          <div className="self-stretch flex flex-col justify-center rounded-[12px] overflow-hidden">
            <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-semibold leading-[20px] text-[#000000]">{text}</p>
          </div>
          <div className="self-stretch flex-1 min-h-0 flex gap-[16px] overflow-hidden">
            <div className="self-stretch flex flex-col justify-between items-end overflow-hidden">
              {leftText3.map((item, i) => (
                <p key={i} className="self-stretch flex-1 min-h-0 m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-right text-[rgba(0,_0,_0,_0.4)]">{item}</p>
              ))}
            </div>
            <div className="flex-1 min-w-0 self-stretch flex flex-col relative overflow-hidden">
              <div className="self-stretch flex-1 min-h-0 flex flex-col gap-[8px] pt-[16px] pr-[0px] pb-[28px] pl-[0px] justify-between" data-figma="Horizontal Line" />
              <ul className="absolute left-[0px] top-[0px] w-[805px] h-[196px] flex gap-[8px] pt-[0px] pr-[0px] pb-[28px] pl-[0px] justify-between items-end overflow-hidden list-none m-0">
                {verticalBar.map((item, i) => (
                  <li key={i} className="flex-1 min-w-0 self-stretch flex flex-col justify-end items-center relative overflow-hidden">
                    <div className="self-stretch flex-1 min-h-0 bg-[#a0bce8] rounded-[8px_8px_0px_0px] opacity-[0]" aria-hidden="true" data-figma="Rectangle" />
                    <div className="self-stretch flex-1 min-h-0 bg-[#a0bce8] opacity-[0]" aria-hidden="true" data-figma="Rectangle" />
                    <div className="self-stretch flex-1 min-h-0 bg-[#a0bce8] opacity-[0]" aria-hidden="true" data-figma="Rectangle" />
                    <div className="self-stretch flex-1 min-h-0 bg-[#a0bce8] opacity-[0]" aria-hidden="true" data-figma="Rectangle" />
                    <div className="self-stretch flex-1 min-h-0 bg-[#a0bce8] rounded-[8px_8px_0px_0px]" aria-hidden="true" data-figma="Rectangle" />
                    <div className="self-stretch flex-1 min-h-0 bg-[#a0bce8]" aria-hidden="true" data-figma="Rectangle" />
                    <div className="self-stretch flex-1 min-h-0 bg-[#a0bce8]" aria-hidden="true" data-figma="Rectangle" />
                    <div className="self-stretch flex-1 min-h-0 bg-[#a0bce8] rounded-[0px_0px_8px_8px]" aria-hidden="true" data-figma="Rectangle" />
                    <div className="absolute left-[18px] top-[52px] w-[33px] h-[16px] flex items-center bg-[linear-gradient(rgba(255,_255,_255,_0.1),_rgba(255,_255,_255,_0.1)),_rgba(0,_0,_0,_0.8)] rounded-[12px] opacity-[0] overflow-hidden">
                      <div className="flex flex-col gap-[8px] justify-center rounded-[12px] overflow-hidden">
                        <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-[#ffffff]">{item.value}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="absolute left-[0px] top-[180px] w-[805px] h-[16px] flex items-center overflow-hidden">
                {bottomText3.map((item, i) => (
                  <span key={i} className="flex-1 min-w-0 m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-center text-[rgba(0,_0,_0,_0.4)]">{item}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <button type="button" className="absolute left-[1061px] top-[96px] w-[71px] h-[24px] flex gap-[4px] py-[4px] px-[8px] justify-center items-center rounded-[8px] overflow-hidden">
        <div className="flex flex-col justify-center rounded-[12px] overflow-hidden">
          <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:12px] font-normal leading-[16px] text-center text-[#000000]">{text}</p>
        </div>
        <div className="flex justify-center items-center overflow-hidden">
          <div className="w-[16px] h-[16px] relative overflow-hidden">
            <svg className="absolute left-[3.5px] top-[5.5px] w-[9px] h-[5px] block overflow-visible" aria-hidden="true" data-figma="Vector" viewBox="0 0 9 5" preserveAspectRatio="none" fill="none">
              <path d="M0.146447 0.159675C0.341709 -0.0532249 0.658291 -0.0532249 0.853553 0.159675L4.14645 3.75C4.34171 3.9629 4.65829 3.9629 4.85355 3.75L8.14645 0.159676C8.34171 -0.0532239 8.65829 -0.0532238 8.85355 0.159676C9.04882 0.372575 9.04882 0.717753 8.85355 0.930652L5.56066 4.52098C4.97487 5.15967 4.02513 5.15968 3.43934 4.52098L0.146447 0.930651C-0.0488155 0.717752 -0.0488155 0.372574 0.146447 0.159675Z" fillRule="evenodd" clipRule="evenodd" fill="#000000" fillOpacity="0.4" />
            </svg>
          </div>
        </div>
      </button>
      <div className="absolute left-[240px] top-[96px] w-[81px] h-[28px] flex flex-col py-[4px] px-[8px] justify-center rounded-[12px] overflow-hidden">
        <p className="self-stretch m-0 font-['Inter',system-ui,sans-serif] text-[length:14px] font-semibold leading-[20px] text-[#000000]">{text}</p>
      </div>
    </div>
  )
}
