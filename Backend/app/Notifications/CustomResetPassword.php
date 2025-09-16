<?php

namespace App\Notifications;

use App\Models\User;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class CustomResetPassword extends Notification
{
    use Queueable;
    public $token ;

    /**
     * Create a new notification instance.
     */
    public function __construct($token)
    {
        $this->token=$token;
    }

    /**
     * Get the notification's delivery channels.
     *
     * @return array<int, string>
     */
    public function via(object $notifiable): array
    {
        return ['mail'];
    }

    /**
     * Get the mail representation of the notification.
     */
    public function toMail(object $notifiable): MailMessage
    {
       $frontendUrl = config('app.frontend_url'); // définissez cette valeur dans .env
       $user=User::where('email',$notifiable->email)->first();

        $url = $frontendUrl . '/reset-password/' . $this->token . '?email=' . urlencode($notifiable->email);

        return (new MailMessage)
            ->subject('Réinitialisation de votre mot de passe')
            ->line('Bonjour '.$user->username.' vous recevez cet e-mail car nous avons reçu une demande de réinitialisation de mot de passe.')
            ->action('Réinitialiser le mot de passe', $url)
            ->line('Si vous n’avez pas demandé de réinitialisation, aucune action n’est requise.');
    
    }

    /**
     * Get the array representation of the notification.
     *
     * @return array<string, mixed>
     */
    public function toArray(object $notifiable): array
    {
        return [
            //
        ];
    }
}
