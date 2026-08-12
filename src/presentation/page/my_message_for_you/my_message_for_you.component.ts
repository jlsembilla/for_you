import { HttpClient } from "@angular/common/http";
import { Component, signal } from "@angular/core";
import MyMessageForYouComponentParams from "./interface/my_message_for_you_component.params";
import { RouterLink } from "@angular/router";

@Component({
    selector: "app-my-message-for-you-page",
    styleUrl: "./my_message_for_you.component.css",
    templateUrl: "./my_message_for_you.component.html",
    imports: [RouterLink]
})

export class MyMessageForYouComponent{
    constructor(private http: HttpClient){}
    myMessageForYou = signal<MyMessageForYouComponentParams[]>([]);

    ngOnInit(){
        this.http.get<MyMessageForYouComponentParams[]>('https://raw.githubusercontent.com/jlsembilla/for_you_site_config/refs/heads/main/mainMessage.txt')
        .subscribe({
            next: (data) => {
                this.myMessageForYou.set(data);
            },
            error: (errorMessage) => {
                console.error(errorMessage);
            }
        })
    }
}