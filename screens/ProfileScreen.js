
import React, { useRef, useState } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  Image,
} from 'react-native';

import useUserStore from '../store';

export default function ProfileScreen({
  announcements = [],
  onOpenAnnouncement,
  onDeleteAnnouncement,
  onOpenStates
}) {
  const scrollRef = useRef(null);
  const [announcementsY, setAnnouncementsY] = useState(0);

  const user = useUserStore((state) => state.user);
  const logoutUser = useUserStore((state) => state.logoutUser);

  const firstName = user?.firstName || 'Студент';
  const lastName = user?.lastName || '';

  const fullName = `${firstName} ${lastName}`.trim();

  const initials = (
    `${firstName.charAt(0)}${lastName.charAt(0)}`
  ).toUpperCase();

  const email = user?.email || 'Email не указан';

  const myAnnouncements = announcements.filter(
    item => item.author === 'Вы'
  );

  const menuItems = [
    {
      icon: '▤',
      title: 'Мои объявления',
      subtitle: 'Просмотр опубликованных объявлений',
      action: 'announcements'
    },
    {
      icon: '♡',
      title: 'Избранное',
      subtitle: 'Сохранённые объявления',
      action: 'favorites'
    },
    {
      icon: '♧',
      title: 'Уведомления',
      subtitle: 'Сообщения и обновления',
      action: 'notifications'
    },
    {
      icon: '⚙',
      title: 'Настройки',
      subtitle: 'Настройки приложения',
      action: 'settings'
    },
    {
      icon: 'ⓘ',
      title: 'О приложении',
      subtitle: 'Информация о FINDIT',
      action: 'about'
    },
    {
      icon: '✓',
      title: 'Статусы объявлений',
      subtitle: 'Возможные состояния объявлений',
      action: 'states'
    }
  ];

  const handleMenuPress = (action) => {
    if (action === 'announcements') {
      scrollRef.current?.scrollTo({
        y: announcementsY,
        animated: true
      });
      return;
    }

    if (action === 'states') {
      onOpenStates?.();
      return;
    }

    const messages = {
      favorites: 'Раздел избранного будет подключён отдельно.',
      notifications: 'Раздел уведомлений будет подключён отдельно.',
      settings: 'Настройки приложения будут добавлены отдельно.',
      about: 'FINDIT — бюро находок кампуса.'
    };

    Alert.alert(
      menuItems.find(item => item.action === action)?.title || 'FINDIT',
      messages[action] || ''
    );
  };

  const handleLogout = () => {
    Alert.alert(
      'Выйти из аккаунта?',
      'Ты действительно хочешь выйти из своего аккаунта?',
      [
        {
          text: 'Отмена',
          style: 'cancel'
        },
        {
          text: 'Выйти',
          style: 'destructive',
          onPress: () => logoutUser()
        }
      ]
    );
  };

  const confirmDelete = (item) => {
    Alert.alert(
      'Удалить объявление?',
      `Ты действительно хочешь удалить «${item.title}»?`,
      [
        {
          text: 'Отмена',
          style: 'cancel'
        },
        {
          text: 'Удалить',
          style: 'destructive',
          onPress: () => onDeleteAnnouncement(item.id)
        }
      ]
    );
  };

  return (
    <View style={styles.container}>

      <ScrollView
        ref={scrollRef}
        showsVerticalScrollIndicator={false}
      >

        <Text style={styles.screenTitle}>
          Личный кабинет
        </Text>

        <View style={styles.profileHeader}>

          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {initials}
            </Text>
          </View>

          <Text style={styles.name}>
            {fullName}
          </Text>

          <Text style={styles.email}>
            {email}
          </Text>

        </View>

        <View style={styles.menuContainer}>

          {menuItems.map((item, index) => (

            <TouchableOpacity
              key={item.action}
              style={[
                styles.menuItem,
                index === menuItems.length - 1 && styles.lastMenuItem
              ]}
              onPress={() => handleMenuPress(item.action)}
              activeOpacity={0.7}
            >

              <View style={styles.menuIcon}>
                <Text style={styles.menuIconText}>
                  {item.icon}
                </Text>
              </View>

              <View style={styles.menuContent}>

                <Text style={styles.menuTitle}>
                  {item.title}
                </Text>

                <Text style={styles.menuSubtitle}>
                  {item.subtitle}
                </Text>

              </View>

              <Text style={styles.arrow}>
                ›
              </Text>

            </TouchableOpacity>

          ))}

        </View>

        <View
          onLayout={(event) => {
            setAnnouncementsY(event.nativeEvent.layout.y);
          }}
          style={styles.announcementsSection}
        >

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              Мои объявления
            </Text>

            <Text style={styles.count}>
              {myAnnouncements.length}
            </Text>
          </View>

          {myAnnouncements.length === 0 ? (

            <View style={styles.emptyCard}>

              <Text style={styles.emptyIcon}>
                ▧
              </Text>

              <Text style={styles.emptyTitle}>
                Пока нет объявлений
              </Text>

              <Text style={styles.emptyDescription}>
                Здесь будут отображаться твои опубликованные находки и потери.
              </Text>

            </View>

          ) : (

            myAnnouncements.map(item => (

              <View
                key={item.id}
                style={styles.announcementCard}
              >

                <TouchableOpacity
                  style={styles.announcementMain}
                  onPress={() => onOpenAnnouncement(item)}
                  activeOpacity={0.8}
                >

                  {item.image ? (

                    <Image
                      source={{ uri: item.image }}
                      style={styles.announcementImage}
                      resizeMode="cover"
                    />

                  ) : (

                    <View
                      style={[
                        styles.announcementIcon,
                        {
                          backgroundColor:
                            item.color || '#DBEAFE'
                        }
                      ]}
                    >
                      <Text style={styles.iconText}>
                        ▧
                      </Text>
                    </View>

                  )}

                  <View style={styles.announcementContent}>

                    <Text style={styles.announcementTitle}>
                      {item.title}
                    </Text>

                    <Text style={styles.announcementInfo}>
                      {item.type === 'found'
                        ? 'Найдено'
                        : 'Потеряно'}
                      {' · '}
                      {item.location}
                    </Text>

                    <Text style={styles.announcementDate}>
                      {item.date}
                    </Text>

                  </View>

                  <Text style={styles.arrow}>
                    ›
                  </Text>

                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => confirmDelete(item)}
                >
                  <Text style={styles.deleteText}>
                    Удалить объявление
                  </Text>
                </TouchableOpacity>

              </View>

            ))

          )}

        </View>

        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
          activeOpacity={0.7}
        >
          <Text style={styles.logoutText}>
            Выйти из аккаунта
          </Text>
        </TouchableOpacity>

        <View style={styles.bottomNote}>
          <Text style={styles.bottomNoteText}>
            FINDIT · Бюро находок кампуса
          </Text>
        </View>

      </ScrollView>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 20,
    paddingTop: 18
  },

  screenTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 25
  },

  profileHeader: {
    alignItems: 'center',
    paddingVertical: 8,
    marginBottom: 27
  },

  avatar: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12
  },

  avatarText: {
    fontSize: 23,
    fontWeight: '700',
    color: '#2448B5'
  },

  name: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1E293B'
  },

  email: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 5
  },

  menuContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#E2E8F0'
  },

  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9'
  },

  lastMenuItem: {
    borderBottomWidth: 0
  },

  menuIcon: {
    width: 38,
    height: 38,
    borderRadius: 11,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center'
  },

  menuIconText: {
    fontSize: 20,
    color: '#2448B5'
  },

  menuContent: {
    flex: 1,
    marginLeft: 12
  },

  menuTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1E293B'
  },

  menuSubtitle: {
    fontSize: 10,
    color: '#94A3B8',
    marginTop: 4
  },

  arrow: {
    fontSize: 23,
    color: '#94A3B8',
    marginLeft: 8
  },

  announcementsSection: {
    marginTop: 28
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1E293B'
  },

  count: {
    fontSize: 12,
    color: '#64748B'
  },

  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 25,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0'
  },

  emptyIcon: {
    fontSize: 35,
    color: '#94A3B8'
  },

  emptyTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E293B',
    marginTop: 10
  },

  emptyDescription: {
    fontSize: 12,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 18,
    marginTop: 7
  },

  announcementCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0'
  },

  announcementMain: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  announcementIcon: {
    width: 65,
    height: 65,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center'
  },

  announcementImage: {
    width: 65,
    height: 65,
    borderRadius: 11
  },

  iconText: {
    fontSize: 25,
    color: '#64748B'
  },

  announcementContent: {
    flex: 1,
    marginLeft: 12
  },

  announcementTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1E293B'
  },

  announcementInfo: {
    fontSize: 10,
    color: '#64748B',
    marginTop: 5
  },

  announcementDate: {
    fontSize: 10,
    color: '#94A3B8',
    marginTop: 4
  },

  deleteButton: {
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    marginTop: 12,
    paddingTop: 11,
    alignItems: 'center'
  },

  deleteText: {
    color: '#DC2626',
    fontSize: 12,
    fontWeight: '600'
  },

  logoutButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FECACA',
    borderRadius: 13,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 25
  },

  logoutText: {
    color: '#DC2626',
    fontSize: 14,
    fontWeight: '600'
  },

  bottomNote: {
    alignItems: 'center',
    paddingVertical: 25
  },

  bottomNoteText: {
    fontSize: 11,
    color: '#94A3B8'
  }

});
