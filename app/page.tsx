import BestsellersSection from '@/components/Home/sections/BestsellersSection';
import GallerySection from '@/components/Home/sections/GallerySection';
import HeroSection from '@/components/Home/sections/HeroSection';
import JoinUsSection from '@/components/Home/sections/JoinUsSection';
import ReviewsSection from '@/components/Home/sections/ReviewsSection';
import WhyChooseUsSection from '@/components/Home/sections/WhyChooseUsSection';

export default function Home() {
	return (
		<div>
			<HeroSection />
			<GallerySection />
			<BestsellersSection />
			<WhyChooseUsSection />
			<ReviewsSection />
			<JoinUsSection />
		</div>
	);
}
