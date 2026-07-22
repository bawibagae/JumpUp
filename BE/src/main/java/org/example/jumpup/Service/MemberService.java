package org.example.jumpup.Service;

import lombok.RequiredArgsConstructor;
import org.example.jumpup.Entity.Member;
import org.example.jumpup.Repository.MemberRepository;
import org.springframework.stereotype.Service;

    @Service
    @RequiredArgsConstructor
    public class MemberService {

        private final MemberRepository memberRepository;


        public Member signup(Member member) {

            if (memberRepository.findByUsername(member.getUsername()).isPresent()) {
                throw new RuntimeException("아이디 중복");
            }

            return memberRepository.save(member);
        }

        public Member signin(Member member) {

            Member findMember = memberRepository
                    .findByUsername(member.getUsername())
                    .orElseThrow(() ->
                            new RuntimeException("로그인 실패")
                    );


            if (!findMember.getPassword().equals(member.getPassword())) {
                throw new RuntimeException("로그인 실패");
            }


            return findMember;
        }
    }

