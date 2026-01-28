import { FlexWrapper } from './../../../../components/FlexWrapper';
import { Button } from './../../../../components/Button';
import { Link } from './../../../../components/Link';
import { theme } from './../../../../styles/Theme';
import styled from 'styled-components';

const Works = styled.section`
	position: relative;
	${FlexWrapper} {
		gap: 30px;
	}
	text-align: left;
`;

const Work = styled.div`
	background-color: ${theme.colors.secondaryBg};

	${Link} {
		padding: 10px 0;

		& + ${Link} {
			margin: 20px;
		}
	}
`;

const Description = styled.div`
	padding: 25px 20px;
`;

const ImageWrapper = styled.div`
	position: relative;

	${Button} {
		opacity: 0;
		position: absolute;
		left: 50%;
		top: 50%;
		transform: translate(-50%, -40%);
		transition: ${theme.animation.transition};

		&::before {
			width: 100%;
			height: 100%;
		}
	}
	&::before {
		content: '';
		position: absolute;
		left: 0;
		right: 0;
		top: 0;
		bottom: 0;
		backdrop-filter: blur(2px);
		background: rgba(0, 0, 0, 0.3);
		opacity: 0;
		transition: ${theme.animation.transition};
	}

	&:hover {
		&::before {
			opacity: 1;
		}
		${Button} {
			opacity: 1;
			transform: translate(-50%, -50%);
		}
	}
	@media ${theme.media.tablet} {
		&::before {
			opacity: 1;
		}
		${Button} {
			opacity: 1;
		}
	}
`;

const Image = styled.img`
	width: 100%;
	height: 260px;
	object-fit: cover;
`;

const Title = styled.h3`
	padding: 25px 0 14px;
`;
const Text = styled.p`
	margin: 14px 0 10px;
`;

export const S = {
	Works,
	Work,
	Description,
	ImageWrapper,
	Image,
	Title,
	Text,
};
