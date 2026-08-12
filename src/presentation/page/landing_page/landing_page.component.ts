import { NgClass } from "@angular/common";
import { afterNextRender, Component, ElementRef, inject, signal, viewChild } from "@angular/core";
import { AudioPlayService } from "../../../service/dependency_injection/audio_play.service";
import { RouterLink } from "@angular/router";
import { HttpClient } from "@angular/common/http";
import LandingPageComponentParams from "./landing_page_component.params";

@Component({
    selector: 'app-landing-page',
    templateUrl: './landing_page.component.html',
    styleUrl: './landing_page_component.css',
    imports: [NgClass, RouterLink],
})

export class LandingPageComponent {
    runningMouse = viewChild<ElementRef>('runningButton');
    overlayDiv = viewChild<ElementRef>('overlayDiv');
    yesButton = viewChild<ElementRef>('yesButton');
    landingPageMessage = signal<LandingPageComponentParams[]>([]);
    isPlayMounted = false;
    rejectionButtonText = ['Ayoko',
        'Bawal',
        'Dapat Yes',
        'Nope',
        'Habulin mo ako',
        '😝😝😝',
        'Bawal ngani',
        'Uggggh!!!',
        'Bahala ka diyan!',
        'BYEEEEE!!',
        '👋👋👋👋'];
    shouldHidden = 'block';
    runningButtonInitialPosition = {
        x: 0,
        y: 0
      };
    messageIsEnded = false;

    private audioService = inject(AudioPlayService);

    constructor(private hhtp: HttpClient){
        afterNextRender(()=>{
            this.setInitialPosition();
        })
    }

    ngOnInit(){
        this.hhtp
        .get<LandingPageComponentParams[]>('https://raw.githubusercontent.com/jlsembilla/for_you_site_config/refs/heads/main/landingPageMessage.txt')
        .subscribe({
            next: (data) => {
                this.landingPageMessage.set(data);
                console.log(this.landingPageMessage);
            },
            error: (errorMessage) => {
                console.error(errorMessage);
                
            }
        })
    }

    setInitialPosition() {
        const element = this.runningMouse()?.nativeElement;
        const yesButton = this.yesButton()?.nativeElement;

        if (!element || !yesButton) return;

        const yesRect = yesButton.getBoundingClientRect();

        element.style.left = `${yesRect.left - element.offsetWidth - 145}px`;
        element.style.top = `${yesRect.top - 5}px`;
    
        this.runningButtonInitialPosition = {
            x: yesRect.left - element.offsetWidth - 145,
            y: yesRect.top - 5
        }
    }

    runFromMouse() {
        const element = this.runningMouse()?.nativeElement;
    
        if (!element) return;
    
        const parent = element.parentElement;
    
        if (!parent) return;
    
        const maxX = parent.clientWidth - element.offsetWidth;
        const maxY = parent.clientHeight - element.offsetHeight;
    
        const randomX = Math.floor(Math.random() * maxX);
        const randomY = Math.floor(Math.random() * maxY);
        
        element.style.left = `${randomX}px`;
        element.style.top = `${randomY}px`;
        element.style.color = 'red';
        element.style.fontWeight = 'bold';
        this.rejectionButtonText.shift();
        this.isRejectRemove(this.rejectionButtonText);
        this.isPlayMounted = true;
    }

    runOnClick(){
        this.runFromMouse();
    }

    playAudio(){
        console.log('Service called!');
        this.audioService.playTrack(this.isPlayMounted);
    }

    isRejectRemove(rejectMessage: string[]){
        if (rejectMessage.length == 1) {
            this.shouldHidden = 'none';
            this.messageIsEnded = true;
        }
    }
    
    removeOverLayDiv() {
        const overlayDivElement = this.overlayDiv()?.nativeElement;
      
        if (!overlayDivElement) return;
      
        overlayDivElement.classList.add('swing-out-top-bck');
      
        this.playAudio();
      
        overlayDivElement.addEventListener(
          'animationend',
          () => {
            overlayDivElement.style.display = 'none';
          },
          { once: true }
        );
      }
}