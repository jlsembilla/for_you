import { Injectable } from "@angular/core";
import { afterNextRender } from "@angular/core";

@Injectable({
    providedIn: 'root'
})

export class AudioPlayService{
    private audio!: HTMLAudioElement;

    constructor(){
        afterNextRender(()=>{
            this.audio = new Audio();
        })
    }

    playTrack(isMounted: boolean){

        if (isMounted) {
            return;
        }
        this.audio.src = 'https://dn721901.ca.archive.org/0/items/tothapi-panata-lyrics/Tothapi%20-%20Panata%20%28Lyrics%29.mp3';
        this.audio.load();
        this.audio.play()
        .then(() => console.log('Playback started'))
        .catch(err => console.error('Playback failed', err));
        this.audio.loop = true;
    }
}