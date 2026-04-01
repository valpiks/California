import AboutCTASection from '@/components/About/AboutCTASection';
import AboutHeroSection from '@/components/About/AboutHeroSection';
import AdvantagesSection from '@/components/About/AdvantagesSection';
import MissionSection from '@/components/About/MissionSection';

const About = () => {
	return (
		<div>
			<AboutHeroSection />
			<MissionSection />
			<AdvantagesSection />
			<AboutCTASection />
		</div>
	);
};

export default About;
