import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import QuestionPageComponentParams from './interface/question_page_component.params';
import { Router } from '@angular/router';

interface Question {
  question: string;
  answers: string[];
  correctAnswer: string;
}

@Component({
  selector: 'app-question-page',
  templateUrl: './question_page.component.html',
  styleUrl: './question_page.component.css',
})
export class QuestionPageComponentPage {
  overLayDivMessage = viewChild<ElementRef>('overLayDivMessage');

  questions = signal<QuestionPageComponentParams[]>([]);

  currentQuestionIndex = 0;

  selectedAnswer: string | null = null;
  isCorrect: boolean | null = null;

  private router = inject(Router);

  constructor(private http: HttpClient){};

  ngOnInit(){
    this.http.get<QuestionPageComponentParams[]>('https://raw.githubusercontent.com/jlsembilla/for_you_site_config/refs/heads/main/questions.txt')
    .subscribe({
        next: (data) => {
          this.questions.set(data)
          console.log(this.questions().length);
          
        },
        error: (errorMessage) => console.log(errorMessage)
    })
  }

  get currentQuestion(): Question {
    return this.questions()[this.currentQuestionIndex];
  }

  selectAnswer(answer: string) {
    console.log(this.currentQuestionIndex);
    console.log(this.questions().length);
    

    if (this.selectedAnswer !== null) {
      this.isCorrect = false;
    }

    this.selectedAnswer = answer;

    this.isCorrect =
      answer === this.currentQuestion.correctAnswer;
  }

  removeOverLayDiv() {
    const overlayDivElement = this.overLayDivMessage()?.nativeElement;

    if (!overlayDivElement) return;
  
    overlayDivElement.classList.add('swing-out-top-bck');
    overlayDivElement.addEventListener(
      'animationend',
      () => {
        overlayDivElement.style.display = 'none';
      },
      { once: true }
    );
  }

  nextQuestion() {

    if (this.currentQuestionIndex < this.questions().length - 1) {

      this.currentQuestionIndex++;

      this.selectedAnswer = null;
      this.isCorrect = null;

    } else {

      this.router.navigate(['/thank_you']);

    }
  }
}