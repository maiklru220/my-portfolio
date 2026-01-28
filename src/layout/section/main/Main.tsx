import React from 'react';
import photo from '../../../assets/icons/Rectangle 3021.jpg';
import { Container } from '../../../components/Container';
import { FlexWrapper } from '../../../components/FlexWrapper';
import { S } from './Main.Styles';
import Typewriter from 'typewriter-effect';
import Tilt from 'react-parallax-tilt';

export const Main: React.FC = () => {
	return (
		<S.Main id={'home'}>
			<Container>
				<FlexWrapper
					align={'center'}
					justify={'space-around'}
					wrap={'wrap'}
					gap={'60px'}
				>
					<S.TextBlock>
						<S.SmallText>Hi There</S.SmallText>
						<S.Name>
							I am <span>Michael Bondarenko</span>
						</S.Name>
						<S.MainTitle>
							<p>A Web Developer.</p>
							<Typewriter
								options={{
									strings: [
										'A Web Developer.',
										'A Frontend Developer',
										'A Web Designer',
									],
									autoStart: true,
									loop: true,
									delay: 150,
								}}
							/>
						</S.MainTitle>
					</S.TextBlock>
					<Tilt
						className='parallax-effect-img'
						tiltMaxAngleX={40}
						tiltMaxAngleY={40}
						perspective={800}
						transitionSpeed={1500}
						scale={1.1}
						gyroscope={true}
					>
						<S.PhotoWrapper>
							<S.Photo src={photo} alt='Michael' />
						</S.PhotoWrapper>
					</Tilt>
				</FlexWrapper>
			</Container>
		</S.Main>
	);
};
