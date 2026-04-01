'use client';

import React from 'react';

type HeroSceneErrorBoundaryProps = {
	children: React.ReactNode;
	fallback: React.ReactNode;
};

type HeroSceneErrorBoundaryState = {
	hasError: boolean;
};

class HeroSceneErrorBoundary extends React.Component<
	HeroSceneErrorBoundaryProps,
	HeroSceneErrorBoundaryState
> {
	state: HeroSceneErrorBoundaryState = {
		hasError: false,
	};

	static getDerivedStateFromError() {
		return { hasError: true };
	}

	componentDidCatch() {}

	render() {
		if (this.state.hasError) {
			return this.props.fallback;
		}

		return this.props.children;
	}
}

export default HeroSceneErrorBoundary;
