'use client';
import BenefitSection from "./BenefitSection"
import { useLanguage } from "@/i18n/LanguageContext"
import { getBenefits } from "@/i18n/translations"

const Benefits: React.FC = () => {
    const { language } = useLanguage();
    const benefits = getBenefits(language);

    return (
        <div id="features">
            <h2 className="sr-only">Features</h2>
            {benefits.map((item, index) => {
                return <BenefitSection key={index} benefit={item} imageAtRight={index % 2 !== 0} />
            })}
        </div>
    )
}

export default Benefits
