import { Routes } from '@angular/router';
import { LandingPageComponent } from '../presentation/page/landing_page/landing_page.component';
import { CarouselComponent } from '../presentation/page/carousel_page/carousel_page.component';
import { MyMessageForYouComponent } from '../presentation/page/my_message_for_you/my_message_for_you.component';
import { QuestionPageComponentPage } from '../presentation/page/questions_page/question_page.component';
import { ThankYouMessagePageComponent } from '../presentation/page/thank_you_message_page/thank_you_message_page.component';

export const routes: Routes = [
    {
        path: '',
        component: LandingPageComponent,
        title: 'Maari ba?',
    },
    {
        path: 'us',
        component: CarouselComponent,
        title: 'Litrato',
    },
    {
        path: 'message',
        component: MyMessageForYouComponent,
        title: 'Mensahe',
    },
    {
        path: 'questions',
        component: QuestionPageComponentPage,
        title: 'How well you know me?'
    },
    {
        path: 'thank_you',
        component: ThankYouMessagePageComponent,
        title: 'Thank you!'
    }
];
