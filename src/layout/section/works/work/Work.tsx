import React from 'react';
import { Button } from '../../../../components/Button';
import { Link } from '../../../../components/Link';
import { S } from './Work.Styles';

type WorkPropsType = {
	src: string;
	title: string;
	text: string;
};

export const Work: React.FC<WorkPropsType> = (props: WorkPropsType) => {
	return (
		<S.Work>
			<S.Description>
				<S.ImageWrapper>
					<S.Image src={props.src} alt='' />
					<Button>view project</Button>
				</S.ImageWrapper>

				<S.Title>{props.title}</S.Title>
				<S.Text>{props.text}</S.Text>

				<Link active href={'#'}>
					demo
				</Link>
				<Link href={'#'}>Code</Link>
			</S.Description>
		</S.Work>
	);
};
