import React from 'react';
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';
import './../../styles/slider.css';
import { S } from './Slider_Styled';

type slidePropsType = {
	text: string;
	userName: string;
};

const Slide = (props: slidePropsType) => {
	return (
		<S.Slide>
			<S.Text>{props.text}</S.Text>
			<S.Name>{props.userName}</S.Name>
		</S.Slide>
	);
};

const items = [
	<Slide
		userName={'- Educational Mentor (IT - Incubator)'}
		text={`Testimonials from mentors and project collaborators will be added in the future.`}
	/>,

	<Slide
		userName={'- Educational Mentor (IT - Incubator)'}
		text={`Feedback and testimonials will be added as I gain professional experience and complete real projects.`}
	/>,

	<Slide
		userName={'- Educational Mentor (IT - Incubator)'}
		text={`Testimonials from mentors and project collaborators will be added in the future.`}
	/>,
];

export const Slider = () => (
	<S.Slider>
		<AliceCarousel mouseTracking items={items} />
	</S.Slider>
);
