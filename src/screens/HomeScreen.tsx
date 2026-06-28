import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  FlatList,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { PostCard } from '../components/PostCard';
import { fetchPosts } from '../api';
import { Post, RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export function HomeScreen({ navigation }: Props) {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  // Loads a specific page and either resets the list or appends to it
  const loadPosts = useCallback(async (pageNum: number, reset: boolean = false) => {
    try {
      setError(null);
      const data = await fetchPosts(pageNum);

      // If GoRest returns less than 20, we've hit the last page
      if (data.length < 20) setHasMore(false);

      // reset=true on first load and pull-to-refresh (replace the list)
      // reset=false on load more (append to the list)
      setPosts(prev => reset ? data : [...prev, ...data]);
    } catch {
      setError('Could not load posts.\nCheck your connection and try again.');
    }
  }, []);

  // Initial load
  useEffect(() => {
    loadPosts(1, true).finally(() => setLoading(false));
  }, [loadPosts]);

  // Pull-to-refresh — resets back to page 1
  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    setPage(1);
    setHasMore(true);
    await loadPosts(1, true);
    setRefreshing(false);
  }, [loadPosts]);

  // Triggered when user scrolls near the bottom
  const onEndReached = useCallback(async () => {
    // Don't fire if already loading or no more pages
    if (loadingMore || !hasMore) return;

    setLoadingMore(true);
    const nextPage = page + 1;
    setPage(nextPage);
    await loadPosts(nextPage, false);
    setLoadingMore(false);
  }, [loadingMore, hasMore, page, loadPosts]);

  const handleRetry = useCallback(() => {
    setLoading(true);
    loadPosts(1, true).finally(() => setLoading(false));
  }, [loadPosts]);

  // ── Loading state ──────────────────────────────────────────────────────────
  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#4F46E5" />
        <Text style={styles.loadingText}>Loading posts…</Text>
      </View>
    );
  }

  // ── Error state ────────────────────────────────────────────────────────────
  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorEmoji}>😕</Text>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryBtn} onPress={handleRetry}>
          <Text style={styles.retryText}>Try Again</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // ── Success state ──────────────────────────────────────────────────────────
  return (
    <FlatList
      data={posts}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => (
        <PostCard
          post={item}
          onPress={() => navigation.navigate('PostDetail', { post: item })}
        />
      )}
      contentContainerStyle={styles.list}
      showsVerticalScrollIndicator={false}
      // Pull to refresh
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          tintColor="#4F46E5"
          colors={['#4F46E5']}
        />
      }
      // Infinite scroll
      onEndReached={onEndReached}
      onEndReachedThreshold={0.5}
      // Spinner shown at the bottom while loading next page
      ListFooterComponent={
        loadingMore ? (
          <View style={styles.footer}>
            <ActivityIndicator color="#4F46E5" />
            <Text style={styles.footerText}>Loading more…</Text>
          </View>
        ) : null
      }
    />
  );
}

const styles = StyleSheet.create({
  list: {
    padding: 16,
    paddingTop: 14,
    paddingBottom: 32,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
    backgroundColor: '#F0F2F8',
  },
  loadingText: {
    marginTop: 14,
    fontSize: 15,
    color: '#6B7280',
  },
  errorEmoji: {
    fontSize: 52,
    marginBottom: 14,
  },
  errorText: {
    fontSize: 15,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 23,
    marginBottom: 24,
  },
  retryBtn: {
    backgroundColor: '#4F46E5',
    paddingHorizontal: 32,
    paddingVertical: 13,
    borderRadius: 12,
  },
  retryText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 20,
    gap: 8,
  },
  footerText: {
    fontSize: 13,
    color: '#9CA3AF',
  },
});