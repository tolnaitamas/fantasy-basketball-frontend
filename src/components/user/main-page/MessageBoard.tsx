import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useSelector } from 'react-redux';
import styles from './MessageBoard.module.css';

import { mainPageService } from '../../../services/mainPageService';
import type { RootState } from '../../../redux/store';
import type { SendMessagePayload } from '../../../types/SendMessagePayload';
import LoadingSpinner from '../../LoadingSpinner';

const MessageBoard = () => {
    const [newMessage, setNewMessage] = useState('');
    const queryClient = useQueryClient();

    const userId = useSelector((state: RootState) => state.auth.userId);
    const leagueId = useSelector((state: RootState) => state.league.leagueId);

    const { data: messagesData, isLoading: isMessagesLoading } = useQuery({
        queryKey: ['leagueMessages', userId],
        queryFn: () => mainPageService.getLeagueMessages(leagueId as number),
        enabled: !!userId,
        refetchInterval: 5000,
    });

    const sendMessageMutation = useMutation({
        mutationFn: (payload: SendMessagePayload) => mainPageService.sendMessage(payload),
        onSuccess: () => {
            setNewMessage('');
            queryClient.invalidateQueries({ queryKey: ['leagueMessages', userId] });
        },
        onError: () => {
            alert('Hiba történt az üzenet küldése során!');
        },
    });

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim() || !userId || !leagueId) return;

        sendMessageMutation.mutate({
            leagueId: leagueId,
            authorId: userId,
            content: newMessage.trim(),
        });
    };

    return (
        <section className={styles.section}>
            <h2>Üzenőfal</h2>

            {isMessagesLoading ? (
                <LoadingSpinner />
            ) : (
                <div className={styles.chatBox}>
                    <div className={styles.messageList}>
                        {messagesData?.map((message: any) => (
                            <div key={message.messageId} className={styles.message}>
                                <strong>{message.authorName}</strong>
                                <span className={styles.date}>
                                    {' '}
                                    ({new Date(message.createdAt).toLocaleString()})
                                </span>
                                <p>{message.content}</p>
                            </div>
                        ))}
                    </div>

                    <form onSubmit={handleSendMessage} className={styles.messageForm}>
                        <input
                            type="text"
                            placeholder="Írj egy üzenetet a ligának..."
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            className={styles.messageInput}
                            disabled={sendMessageMutation.isPending}
                        />
                        <button
                            type="submit"
                            className={styles.sendButton}
                            disabled={sendMessageMutation.isPending || !newMessage.trim()}
                        >
                            {sendMessageMutation.isPending ? 'Küldés...' : 'Küldés'}
                        </button>
                    </form>
                </div>
            )}
        </section>
    );
};

export default MessageBoard;
