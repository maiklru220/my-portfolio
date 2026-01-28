import React from 'react';
import { SectionTitle } from '../../../components/SectionTitle';
import { FlexWrapper } from '../../../components/FlexWrapper';
import { Skill } from './skill/Skill';
import { S } from './Skills_Styles';
import { Container } from '../../../components/Container';
import { Fade } from 'react-awesome-reveal';

const skillData = [
	{
		iconId: 'code',
		title: 'html5',
		description:
			'I create semantic, accessible, and well-structured markup following modern web standards.',
	},
	{
		iconId: 'css',
		title: 'css3',
		description:
			'I build responsive layouts using Flexbox and Grid, with attention to clean and maintainable styles.',
	},
	{
		iconId: 'react',
		title: 'React',
		description:
			'I develop reusable components using hooks, props, and modern React patterns.',
	},
	{
		iconId: 'typescript',
		title: 'typescript',
		description:
			'I use TypeScript to improve code reliability with strong typing and clear interfaces.',
	},
	{
		iconId: 'styled components',
		title: 'styled components',
		description:
			'I use styled-components to build reusable, maintainable UI components with scoped styles in React applications.',
	},
	{
		iconId: 'figma',
		title: 'WEB DESIGN',
		description:
			'I work with design layouts and implement them accurately into responsive user interfaces. ',
	},
];

export const Skills: React.FC = () => {
	return (
		<S.Skills id={'skills'}>
			<Container>
				<SectionTitle>My Skills</SectionTitle>
				<FlexWrapper wrap={'wrap'} justify={'space-between'}>
					<Fade cascade={true} damping={0.2}>
						{skillData.map((s, index) => {
							return (
								<Skill
									iconId={s.iconId}
									key={index}
									title={s.title}
									description={s.description}
								/>
							);
						})}
					</Fade>
				</FlexWrapper>
			</Container>
		</S.Skills>
	);
};
