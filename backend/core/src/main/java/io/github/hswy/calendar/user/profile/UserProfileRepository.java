package io.github.hswy.calendar.user.profile;


import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;
import org.springframework.data.jpa.repository.JpaRepository;

interface UserProfileRepository extends JpaRepository<UserProfileEntity, Long> {
    boolean existsByNicknameAndTag(String nickname, String tag);
    Slice<UserProfileEntity> findByTagContainingIgnoreCase(String tag, Pageable pageable);
    Slice<UserProfileEntity> findByNicknameContainingIgnoreCase(String nickname, Pageable pageable);
}
