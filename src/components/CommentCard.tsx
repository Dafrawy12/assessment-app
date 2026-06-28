import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Avatar } from './Avatar';
import { Comment } from '../types';

interface CommentCardProps {
  comment: Comment;
}

export function CommentCard({ comment }: CommentCardProps) {
  return (
    <View style={styles.card}>
      {/* Header: avatar + name + email */}
      <View style={styles.headerRow}>
        <Avatar name={comment.name} size={38} />
        <View style={styles.info}>
          <Text style={styles.name}>{comment.name}</Text>
          <Text style={styles.email} numberOfLines={1}>
            {comment.email}
          </Text>
        </View>
      </View>

      {/* Comment body */}
      <Text style={styles.body}>{comment.body}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#F6F7FC',
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E8EAF2',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  info: {
    flex: 1,
    marginLeft: 10,
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E1B4B',
    marginBottom: 2,
  },
  email: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  body: {
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 20,
  },
});
